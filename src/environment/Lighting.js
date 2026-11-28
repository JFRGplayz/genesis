// ==========================================
// GENESIS
// SECTION 01: LIGHTING
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';


export function createLighting(scene) {

    const ambient = new THREE.HemisphereLight(
        0xd9edff,
        0x39452c,
        1.8
    );

    scene.add(ambient);


    const sunlight = new THREE.DirectionalLight(
        0xffedcc,
        2.5
    );

    sunlight.position.set(80, 100, 30);

    sunlight.castShadow = true;

    sunlight.shadow.mapSize.set(2048, 2048);

    sunlight.shadow.camera.left = -60;
    sunlight.shadow.camera.right = 60;

    sunlight.shadow.camera.top = 60;
    sunlight.shadow.camera.bottom = -60;

    sunlight.shadow.camera.near = 1;
    sunlight.shadow.camera.far = 200;

    scene.add(sunlight);

    return {
        ambient,
        sunlight
    };

}
