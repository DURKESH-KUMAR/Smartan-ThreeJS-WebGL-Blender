# Blender Character Viewer (Three.js)

> Shows an animated Blender character in the browser with Three.js, served by a small Express app.

The page loads a glTF scene exported from Blender and plays all of its animations.

## Files

- `app.js` - Express server on port 3000
- `index.html` - page with the 3D canvas
- `public/src/main.js` - scene, camera, renderer and animation loop
- `public/src/Helpers/ModelHelper.js` - glTF loading
- `public/models/final.gltf` - the character
- `public/models/animation_data.json` - animation data
- `package.json` - dependencies

## Getting started

```bash
git clone https://github.com/DURKESH-KUMAR/Smartan-ThreeJS-WebGL-Blender.git
cd Smartan-ThreeJS-WebGL-Blender
```

You need Node.js.
```bash
npm install
node app.js
```
Open `http://localhost:3000`.

To use your own character, export it from Blender as glTF and replace `public/models/final.gltf`.

## Notes

The server exposes `node_modules` to the browser, which is fine for local use. Use a bundler such as Vite before deploying it.

## Credits

Based on the [Blender_To_ThreeJS](https://github.com/ClassOutside/Blender_To_ThreeJS) starter project by ClassOutside.

## Author

**Durkesh Kumar S** - [GitHub](https://github.com/DURKESH-KUMAR) | [LinkedIn](https://www.linkedin.com/in/durkeshkumar)
