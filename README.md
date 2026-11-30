# ADITYA.DEV — Developer City

A cinematic, interactive 3D portfolio city for Aditya Raj.

## Run locally
1. Install Node.js.
2. Open PowerShell in this repository folder.
3. Run `npx serve . -l 3000`.
4. Open **http://localhost:3000**.

If port 3000 is busy, use `npx serve . -l 3001` and open http://localhost:3001.

This is a static Three.js experience; no npm install or build step is required. Three.js is loaded from jsDelivr, so an internet connection is needed.

## Controls
- WASD / arrow keys: move the avatar
- Drag inside the scene: rotate the view
- E: enter a nearby district
- Esc: close a district
- Touch arrows: mobile movement
- Replay tour: cinematic camera introduction

## Notes
The current avatar is a stylized procedural 3D stand-in inspired by Aditya's supplied photo. The dedicated image-to-3D generation could not run because the connected 3D workspace had insufficient credits. The photo is used as the profile portrait; it is not projected onto a 3D mesh.

The original portfolio repository and live site are not modified.
