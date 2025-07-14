# 🧍‍♂️ Blender Animation Visualizer in Three.js

This project is a **web-based 3D animation viewer** built using **Three.js**. It renders a virtual environment containing a **Blender-created character**, and performs animations dynamically by reading motion or pose data from a provided **JSON** or **CSV** file.

---

## 🌐 Project Overview

- ✅ Built with **Three.js**
- ✅ Integrates a **Blender-exported character** (.glTF / .glb)
- ✅ Reads **CSV or JSON** data files to drive animation
- ✅ Fully rendered and interactive 3D environment
- ✅ Custom pose/motion mapping to skeleton/rig

---

## 🎯 Key Features

- 🎮 **Interactive Web Viewer** – View the 3D scene and character in-browser
- 📁 **Data-Driven Animation** – Upload CSV/JSON to animate the character
- 🧍 **Blender Rig Support** – Character is fully rigged and imported from Blender
- 📦 **GLTF/GLB Support** – Lightweight and efficient asset loading
- 🧠 **Pose Mapping Engine** – Maps data points (e.g., joint positions or angles) to character bones
- 🌐 **Responsive Design** – Works across modern browsers and devices

---

## 🔧 Technologies Used

- **Three.js** – 3D rendering library
- **Blender** – For 3D modeling and rigging
- **GLTF/GLB Loader** – To import Blender models into Three.js
- **JavaScript** – Core scripting
- **CSV/JSON Parsers** – To read and process motion data
- **HTML/CSS** – For UI and layout

---

## 🚀 How It Works

1. The site loads a **Blender character model** exported in `.glb` or `.gltf` format.
2. The user uploads a **JSON** or **CSV** file containing **pose/motion data** (e.g., keyframes, bone positions, or rotation values).
3. The app parses the data and maps it to the corresponding bones of the 3D character.
4. The character animates live in the virtual environment rendered via **Three.js**.

---
