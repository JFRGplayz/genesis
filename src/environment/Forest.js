// ==========================================
// SECTION 01: FOREST GENERATOR
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

import { terrainHeight } from './Terrain.js';


// ==========================================
// SECTION 02: RANDOM GENERATOR
// ==========================================

function randomGenerator(seed) {

    return function () {

        seed |= 0;
        seed = seed + 0x6D2B79F5 | 0;

        let t = Math.imul(
            seed ^ seed >>> 15,
            1 | seed
        );

        t = t + Math.imul(
            t ^ t >>> 7,
            61 | t
        ) ^ t;

        return (
            (t ^ t >>> 14) >>> 0
        ) / 4294967296;
    };
}


// ==========================================
// SECTION 03: FOREST
// ==========================================

export function createForest(scene) {

    const random = randomGenerator(12345);

    const count = 450;

    const trees = [];

    const trunkGeometry =
        new THREE.CylinderGeometry(
            0.15,
            0.25,
            1,
            7
        );

    const leafGeometry =
        new THREE.IcosahedronGeometry(1, 1);


    const trunkMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x63432b,
            roughness: 1
        });

    const leafMaterial =
        new THREE.MeshStandardMaterial({
            color: 0x497d3d,
            roughness: 1
        });


    const trunks = new THREE.InstancedMesh(
        trunkGeometry,
        trunkMaterial,
        count
    );

    const leaves = new THREE.InstancedMesh(
        leafGeometry,
        leafMaterial,
        count
    );


    const dummy = new THREE.Object3D();

    const color = new THREE.Color();


    // ======================================
    // SECTION 04: GENERATE TREES
    // ======================================

    let instance = 0;

    for (let i = 0; i < count; i++) {

        const x = (random() - 0.5) * 270;
        const z = (random() - 0.5) * 270;

        // Keep the starting area clear

        if (Math.hypot(x, z) < 14) {
            continue;
        }

        const ground = terrainHeight(x, z);

        const height = 7 + random() * 6;

        const scale = 0.8 + random() * 0.7;

        const canopy = 2.5 + random() * 2.2;


        // Tree trunk

        dummy.position.set(
            x,
            ground + height / 2,
            z
        );

        dummy.scale.set(
            scale,
            height,
            scale
        );

        dummy.rotation.set(0, random() * 6.28, 0);

        dummy.updateMatrix();

        trunks.setMatrixAt(instance, dummy.matrix);


        // Tree foliage

        dummy.position.set(
            x,
            ground + height * 0.85,
            z
        );

        dummy.scale.set(
            canopy,
            canopy * 1.25,
            canopy
        );

        dummy.rotation.set(
            random() * 0.2,
            random() * 6.28,
            random() * 0.2
        );

        dummy.updateMatrix();

        leaves.setMatrixAt(instance, dummy.matrix);


        // Slight variation in foliage colours

        color.setHSL(
            0.28 + random() * 0.04,
            0.35 + random() * 0.15,
            0.25 + random() * 0.12
        );

        leaves.setColorAt(instance, color);

        // Collision information

        trees.push({
            x,
            z,
            radius: scale * 0.9
        });

        instance++;
        
    }


    trunks.count = instance;
    leaves.count = instance;

    trunks.castShadow = true;
    leaves.castShadow = true;

    scene.add(trunks);
    scene.add(leaves);

    return trees;
}
