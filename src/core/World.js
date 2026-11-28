// ==========================================
// GENESIS
// SECTION 01: WORLD
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

import { createTerrain } from
    '../environment/Terrain.js';

import { createForest } from
    '../environment/Forest.js';

import { createLighting } from
    '../environment/Lighting.js';


export class World {

    constructor(scene) {

        this.scene = scene;

        // Atmosphere

        this.scene.background = new THREE.Color(
            0x91b6ad
        );

        this.scene.fog = new THREE.FogExp2(
            0x91b6ad,
            0.0035
        );

        // Lighting

        this.lighting = createLighting(
            this.scene
        );

        // Terrain

        this.terrain = createTerrain(
            this.scene
        );

        // Vegetation

        this.colliders = createForest(
            this.scene
        );

    }

}
