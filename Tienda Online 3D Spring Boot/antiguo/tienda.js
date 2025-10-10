import { BasicCharacterController } from '../character.js';

let scene, camera, renderer, supermarketModel, clientModel, mixer, walkAction, idleAction;
let moveForward = false, moveBackward = false, turnLeft = false, turnRight = false;
let velocity = 0;
let direction = new THREE.Vector3(0, 0, -1);
let characterController;

init();
animate();

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // Add lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // Add a grid helper for better visibility
    const gridHelper = new THREE.GridHelper(100, 100);
    scene.add(gridHelper);

    const loader = new THREE.GLTFLoader();
    loader.load('Establecimiento/scene.gltf', function (gltf) {
        supermarketModel = gltf.scene;
        supermarketModel.scale.set(1, 1, 1); // Adjust scale if necessary
        scene.add(supermarketModel);
        supermarketModel.position.set(0, 0, 0);
        console.log('Supermarket model loaded');
    }, undefined, function (error) {
        console.error(error);
    });

    loader.load('Cliente/scene.gltf', function (gltf) {
        clientModel = gltf.scene;
        clientModel.scale.set(0.033, 0.033, 0.033); // Adjust scale if necessary
        scene.add(clientModel);
        clientModel.position.set(0, 0, 3);

        mixer = new THREE.AnimationMixer(clientModel);
        walkAction = mixer.clipAction(gltf.animations.find(clip => clip.name === 'Walk'));
        idleAction = mixer.clipAction(gltf.animations.find(clip => clip.name === 'Idle'));
        idleAction.play();

        console.log('Client model loaded');
    }, undefined, function (error) {
        console.error(error);
    });

    const params = {
        camera: camera,
        scene: scene,
    };
    characterController = new BasicCharacterController(params);

    camera.position.set(10, 10, 10);
    window.addEventListener('resize', onWindowResize, false);
    document.addEventListener('keydown', onKeyDown, false);
    document.addEventListener('keyup', onKeyUp, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function onKeyDown(event) {
    switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
            moveForward = true;
            if (walkAction && idleAction) {
                idleAction.stop();
                walkAction.play();
            }
            break;
        case 'ArrowLeft':
        case 'KeyA':
            turnLeft = true;
            break;
        case 'ArrowDown':
        case 'KeyS':
            moveBackward = true;
            break;
        case 'ArrowRight':
        case 'KeyD':
            turnRight = true;
            break;
    }
}

function onKeyUp(event) {
    switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
            moveForward = false;
            if (walkAction && idleAction) {
                walkAction.stop();
                idleAction.play();
            }
            break;
        case 'ArrowLeft':
        case 'KeyA':
            turnLeft = false;
            break;
        case 'ArrowDown':
        case 'KeyS':
            moveBackward = false;
            break;
        case 'ArrowRight':
        case 'KeyD':
            turnRight = false;
            break;
    }
}

function animate() {
    requestAnimationFrame(animate);

    if (characterController) {
        characterController.Update(0.01);

        // Update camera position to follow the character
        const offset = new THREE.Vector3(0, 10, -20);
        const cameraPosition = offset.applyMatrix4(characterController._target.matrixWorld);
        camera.position.lerp(cameraPosition, 0.1);
        camera.lookAt(characterController._target.position);
    }

    renderer.render(scene, camera);
}

