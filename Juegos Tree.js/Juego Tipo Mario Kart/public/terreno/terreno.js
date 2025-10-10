// Set up the scene, camera, and renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

// Load the texture for the terrain
const textureLoader = new THREE.TextureLoader();
const terrainTexture = textureLoader.load('../carreteraEjemplo.webp');

// Create the geometry for the terrain
const terrainGeometry = new THREE.PlaneGeometry(5000, 5000, 500, 500);

// Create the material for the terrain
const terrainMaterial = new THREE.MeshStandardMaterial({
    map: terrainTexture,
    side: THREE.DoubleSide
});

// Create the mesh for the terrain
const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
terrain.rotation.x = -Math.PI / 2; // Rotate the terrain to be flat

// Add the terrain to the scene
scene.add(terrain);

// Set the camera position
camera.position.z = 100;
camera.position.y = 50;
camera.lookAt(terrain.position);

// Add a light source
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(0, 100, 100).normalize();
scene.add(light);

// Render the scene
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();
