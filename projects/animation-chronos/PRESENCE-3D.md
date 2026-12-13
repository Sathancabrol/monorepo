# CRONOS Presence 3D — v0.1

This is a new entry point in the existing animation-chronos project. The legacy scripted experience is preserved. The 3D surface is an original WebGL2 ray-marched shader, not an export of the private AI Studio simulation and not a GPGPU fluid solver.

## Local launch (Windows)

From the repository checkout:

```powershell
git fetch origin feat/cronos-presence-3d
git switch feat/cronos-presence-3d
cd projects/animation-chronos
npm ci
npm run dev -- --host 127.0.0.1
```

Open http://127.0.0.1:3000/presence.html (adjust port if Vite selects another).
The default model endpoint is http://127.0.0.1:11434/v1. Ollama must already be running with at least one installed model. Configure its allowed origin to the exact local Vite origin if needed, e.g. OLLAMA_ORIGINS=http://127.0.0.1:3000 in Windows user environment variables, then completely restart Ollama. Do not expose Ollama to the internet or allow all origins.

The Options dialog accepts a local OpenAI-compatible endpoint supporting GET /models and POST /chat/completions. A preferred model may be entered; otherwise up to three candidates are actually probed. The implementation uses no API key and does not discover arbitrary local ports. A Hermes-compatible gateway must be configured separately. Direct Ollama chat is not Hermes orchestration and does not reuse Olympus memory or tools.

Local browser voices only are enumerated. The microphone uses optional browser SpeechRecognition, which may rely on a remote service; the typed input remains local. The harmonic audio is original and driven by speech lifecycle/boundary events plus its actual Web Audio output. Browser SpeechSynthesis audio cannot be captured directly by this page; no real speech PCM analysis is claimed.

## Acceptance checks (to perform on the laptop)
- Disconnected: no sound, no animated impulse; model meter zero.
- Missing service or model: no false connected state.
- Connect to a real local model: completion probe returns nonempty content; status displays model.
- Send a prompt: answer originates from endpoint; voice starts speaking and resonance reacts.
- Disconnect during request or speech: abort, cancel, mute, reset state.
- Stop model service while idle: heartbeat eventually disconnects.
- Options: voice, pitch, volume, resonance, quality, turbulence, color and camera update; settings persist; reset restores defaults.
- WebGL2 graphics: check shader compilation and FPS at Eco/Balanced on GTX 1650.
- npm run build: both index.html and presence.html should be emitted.

Not yet verified against the actual laptop, VoiceStudio, CRONOS Core, or the AI Studio source. No changes to the main branch.
