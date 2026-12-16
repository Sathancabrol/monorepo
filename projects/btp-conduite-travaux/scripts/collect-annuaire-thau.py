#!/usr/bin/env python3
"""Collect public construction company snapshots, resumable and offline-friendly.
Standard library only. Does not modify existing snapshots unless --output is explicitly set.
"""
import argparse,json,time,urllib.request,urllib.parse, pathlib, os
API="https://recherche-entreprises.api.gouv.fr/search"
GEO="https://geo.api.gouv.fr/epcis/200066355/communes?fields=nom,code"
def get(url):
    for i in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"BTP-Intel/1.0"}),timeout=45) as r:
                return json.load(r)
        except Exception:
            if i==4: raise
            time.sleep(2**i)
def atomic(path,obj):
    tmp=path.with_suffix(path.suffix+".tmp")
    tmp.write_text(json.dumps(obj,ensure_ascii=False),encoding="utf-8")
    os.replace(tmp,path)
def collect(args):
    out=pathlib.Path(args.output);out.mkdir(parents=True,exist_ok=True)
    state=out/"annuaire-state.json"
    d=json.loads(state.read_text(encoding="utf-8")) if state.exists() else {"source":API,"coverage":{},"rows":{}}
    communes=get(GEO)
    for c in sorted(communes,key=lambda c:c["code"]!="34108"):
        code=c["code"]; cov=d["coverage"].setdefault(code,{"name":c["nom"],"pages":[],"total":None})
        page=1
        while cov["total"] is None or page<=((cov["total"]+24)//25):
            if page in cov["pages"]:page+=1;continue
            url=API+"?"+urllib.parse.urlencode({"code_commune":code,"section_activite_principale":"F","etat_administratif":"A","per_page":25,"page":page})
            p=get(url);cov["total"]=p["total_results"]
            for v in p["results"]:
                if v.get("statut_diffusion")!="O":continue
                est=[]
                for e in v.get("matching_etablissements",[]):
                    if e.get("commune")!=code or e.get("etat_administratif")!="A" or e.get("statut_diffusion_etablissement")!="O":continue
                    est.append({k:e.get(k) for k in ("siret","commune","adresse","latitude","longitude","est_siege")} | {"ville":e.get("libelle_commune"),"naf":e.get("activite_principale"),"naf25":e.get("activite_principale_naf25"),"effectif":e.get("tranche_effectif_salarie"),"annee_effectif":e.get("annee_tranche_effectif_salarie")})
                if not est:continue
                key=v["siren"]; prior=d["rows"].get(key,{})
                d["rows"][key]={"siren":key,"nom":v.get("nom_complet"),"naf":v.get("activite_principale"),"naf25":v.get("activite_principale_naf25"),"categorie":v.get("categorie_entreprise"),"effectif":v.get("tranche_effectif_salarie"),"annee_effectif":v.get("annee_tranche_effectif_salarie"),"finances":v.get("finances"),"date_maj":v.get("date_mise_a_jour"),"etablissements":list({e["siret"]:e for e in prior.get("etablissements",[])+est}.values())}
            cov["pages"].append(page);atomic(state,d)
            print(code,page,len(d["rows"]),flush=True);page+=1;time.sleep(.4)
    snapshot={"source":API,"date":time.strftime("%Y-%m-%d"),"coverage":d["coverage"],"rows":list(d["rows"].values())}
    atomic(out/"annuaire-thau-full.json",snapshot)
    js=out/"annuaire-thau-full.js";tmp=js.with_suffix(".tmp");tmp.write_text("(window.BTP_OFFICIAL_IMPORTS ||= []).push("+json.dumps(snapshot,ensure_ascii=False)+");\n",encoding="utf-8");os.replace(tmp,js)
if __name__=="__main__":
    p=argparse.ArgumentParser();p.add_argument("--output",default="imports-local");collect(p.parse_args())
