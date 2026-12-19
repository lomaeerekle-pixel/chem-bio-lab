Place real anatomical 3D models here for the 3D Anatomy page.

Expected files (preferred):
  ./models/male_body.glb
  ./models/female_body.glb

Optional modular organ models (used when present):
  ./models/organs/<structure-id>.glb
  e.g. ./models/organs/heart.glb, ./models/organs/lungs.glb

Supported formats: .glb / .gltf
The app will auto-load, normalize scale/centering, map meshes by name to organs/systems,
and enable click/hover selection, search focus, layers, x-ray, and isolate.

If a model is missing, the app shows the expected path and displays a smooth, sex-specific anatomical reference with selectable organs; simulations/search/layers keep working.

CDN note:
The import map in index.html already includes "three/addons/", so GLTFLoader and RoomEnvironment load from the same Three.js version as the core library.

For .gltf files with external .bin/textures, keep those files alongside the .gltf in ./models/ (or ./models/organs/).
