// ==========================================
// GENESIS
// SECTION 01: GAME ENGINE
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

import { Input } from './Input.js';

import { World } from './World.js';

import { Player } from '../player/Player.js';


export class Game {

    constructor() {

        // Scene

        this.scene = new THREE.Scene();


        // Camera

        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );


        // Renderer

        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        this.renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        this.renderer.outputColorSpace =
            THREE.SRGBColorSpace;

        this.renderer.toneMapping =
            THREE.ACESFilmicToneMapping;

        this.renderer.toneMappingExposure = 1.1;

        this.renderer.shadowMap.enabled = true;

        this.renderer.shadowMap.type =
            THREE.PCFSoftShadowMap;

        document.body.appendChild(
            this.renderer.domElement
        );


        // World

        this.world = new World(this.scene);


        // Input

        this.input = new Input();


        // Player

        this.player = new Player(
            this.camera,
            this.input,
            this.world.colliders
        );


        // Interface

        this.overlay = document.getElementById('overlay');

        this.startButton = document.getElementById('start');

        this.startButton.addEventListener('click', () => {

            this.renderer.domElement.requestPointerLock();

        });


        document.addEventListener(
            'pointerlockchange',
            () => {

                const playing =
                    document.pointerLockElement ===
                    this.renderer.domElement;

                document.body.classList.toggle(
                    'playing',
                    playing
                );

                this.startButton.textContent =
                    playing
                        ? 'ENTER WORLD'
                        : 'RESUME / ENTER WORLD';

            }
        );


        // Window resizing

        window.addEventListener('resize', () => {

            this.camera.aspect =
                window.innerWidth / window.innerHeight;

            this.camera.updateProjectionMatrix();

            this.renderer.setSize(
                window.innerWidth,
                window.innerHeight
            );

            this.renderer.setPixelRatio(
                Math.min(window.devicePixelRatio, 2)
            );

        });


        // Game loop

        this.clock = new THREE.Clock();

        this.animate();

    }


    animate = () => {

        requestAnimationFrame(this.animate);

        const delta = Math.min(
            this.clock.getDelta(),
            0.05
        );


        if (
            document.pointerLockElement ===
            this.renderer.domElement
        ) {

            this.player.update(delta);

        }


        this.renderer.render(
            this.scene,
            this.camera
        );

    };

}
