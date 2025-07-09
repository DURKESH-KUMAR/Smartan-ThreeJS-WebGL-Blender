// Helpers/ModelHelper.js
import { GLTFLoader } from '/node_modules/three/examples/jsm/loaders/GLTFLoader.js';

const scenePath = '/public/models/final.gltf'

export const LoadGLTFByPath = (scene) => {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();

    loader.load(scenePath, (gltf) => {
      scene.add(gltf.scene);

      // Return both model and animations
      resolve({
        scene: gltf.scene,
        animations: gltf.animations
      });
    }, undefined, (error) => {
      reject(error);
    });
  });
};
