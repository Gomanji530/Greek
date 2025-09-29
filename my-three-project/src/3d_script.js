import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';


let camera, scene, renderer, controls;
let currentMesh, nextMesh;

let currentTexture = '/3d_textures/pp_outside_rev.jpg'; 
const textures = {
    inside: '/3d_textures/pp_inside_rev.jpg',
    outside: '/3d_textures/pp_outside_rev.jpg'
};

let fadeProgress = 0;
let fadeDuration = 2.0;
let targetTexture = null;

let moveForward = false, moveBackward = false, moveLeft = false, moveRight = false;
let prevTime = performance.now();
const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();

init();

function init() {
    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 0.01;

    scene = new THREE.Scene();

    const texture = new THREE.TextureLoader().load(currentTexture);
    texture.colorSpace = THREE.SRGBColorSpace;

    const geometry = new THREE.SphereGeometry(50, 64, 64);
    const material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.BackSide,
        transparent: true,
        opacity: 1
    });

    currentMesh = new THREE.Mesh(geometry, material);
    scene.add(currentMesh);

    const light = new THREE.HemisphereLight(0xeeeeff, 0x777788, 2.5);
    light.position.set(0.5, 1, 0.75);
    scene.add(light);

    controls = new PointerLockControls(camera, document.body);
    document.getElementById('instructions').addEventListener('click', () => controls.lock());
    
    controls.addEventListener('lock', () => {
        document.getElementById('blocker').style.display = 'none';
    });

    controls.addEventListener('unlock', () => {
        document.getElementById('blocker').style.display = 'block';
    });

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    renderer.setAnimationLoop(animate);

    document.getElementById('switch-to-outside').addEventListener('click', switchTexture);
}

function switchTexture() {
    if (fadeProgress > 0) return;

    const newTexture = currentTexture === textures.inside ? textures.outside : textures.inside;
    new THREE.TextureLoader().load(newTexture, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        targetTexture = texture;
        fadeProgress = 0;

        const geometry = new THREE.SphereGeometry(50, 64, 64);
        const material = new THREE.MeshBasicMaterial({
            map: targetTexture,
            side: THREE.BackSide,
            transparent: true,
            opacity: 0
        });

        nextMesh = new THREE.Mesh(geometry, material);
        scene.add(nextMesh);
    });
}

function animate() {
    const time = performance.now();
    const delta = (time - prevTime) / 1000;

    if (targetTexture && fadeProgress < fadeDuration) {
        fadeProgress += delta;
        const alpha = fadeProgress / fadeDuration;
        currentMesh.material.opacity = 1 - alpha;
        nextMesh.material.opacity = alpha;

        if (alpha >= 1) {
            scene.remove(currentMesh);
            currentMesh = nextMesh;
            nextMesh = null;
            targetTexture = null;
            currentTexture = currentTexture === textures.inside ? textures.outside : textures.inside;
        }
    }

    prevTime = time;
    renderer.render(scene, camera);
}

function onKeyDown(event) {
    if (event.code === 'Enter') switchTexture();
}

function onKeyUp(event) {}
