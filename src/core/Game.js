// ==========================================
// GENESIS
// SECTION 01: GAME ENGINE
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

import { Input } from './Input.js';

import { Player } from '../player/Player.js';

import { createTerrain } from '../environment/Terrain.js';

import { createForest } from '../environment/Forest.js';


export class Game {

    constructor() {

        // ==================================
        // SECTION 02: INITIALISE SCENE
        // ==================================

        this.scene = new THREE.Scene();

        this.scene.background = new THREE.Color(
            0x91b6ad
        );

        this.scene.fog = new THREE.FogExp2(
            0x91b6ad,
            0.0035
        );


        // ==================================
        // SECTION 03: CAMERA
        // ==================================

        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );


        // ==================================
        // SECTION 04: RENDERER
        // ==================================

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


        // ==================================
        // SECTION 05: LIGHTING
        // ==================================

        const ambient = new THREE.HemisphereLight(
            0xd9edff,
            0x39452c,
            1.8
        );

        this.scene.add(ambient);


        const sunlight = new THREE.DirectionalLight(
            0xffedcc,
            2.5
        );

        sunlight.position.set(
            80,
            100,
            30
        );

        sunlight.castShadow = true;

        sunlight.shadow.mapSize.set(
            2048,
            2048
        );

        sunlight.shadow.camera.left = -60;
        sunlight.shadow.camera.right = 60;

        sunlight.shadow.camera.top = 60;
        sunlight.shadow.camera.bottom = -60;

        sunlight.shadow.camera.near = 1;
        sunlight.shadow.camera.far = 200;

        this.scene.add(sunlight);


        // ==================================
        // SECTION 06: ENVIRONMENT
        // ==================================

        this.terrain = createTerrain(this.scene);

        this.colliders = createForest(this.scene);


        // ==================================
        // SECTION 07: INPUT
        // ==================================

        this.input = new Input();


        // ==================================
        // SECTION 08: PLAYER
        // ==================================

        this.player = new Player(
            this.camera,
            this.input,
            this.colliders
        );


        // ==================================
        // SECTION 09: GAME INTERFACE
        // ==================================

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
                    playing ? 'ENTER WORLD' : 'RESUME / ENTER WORLD';

            }
        );


        // ==================================
        // SECTION 10: WINDOW RESIZING
        // ==================================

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


        // ==================================
        // SECTION 11: GAME LOOP
        // ==================================

        this.clock = new THREE.Clock();

        this.animate();

    }


    // ======================================
    // SECTION 12: ANIMATION LOOP
    // ======================================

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
