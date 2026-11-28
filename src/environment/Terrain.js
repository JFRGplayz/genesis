// ==========================================
// SECTION 01: TERRAIN GENERATOR
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';


// ==========================================
// SECTION 02: HEIGHT FUNCTION
// ==========================================

export function terrainHeight(x, z) {

    const distance = Math.sqrt(x * x + z * z);

    const clearing = Math.exp(
        -(distance * distance) / 900
    );

    const hills =
        Math.sin(x * 0.018) * 3.2 +
        Math.cos(z * 0.021) * 2.4 +
        Math.sin((x + z) * 0.012) * 2;

    const ridges =
        Math.sin(
            x * 0.045 +
            Math.sin(z * 0.025) * 1.4
        ) * 0.9;

    return (
        (hills + ridges) *
        (1 - clearing * 0.85)
    );
}


// ==========================================
// SECTION 03: CREATE TERRAIN
// ==========================================

export function createTerrain(scene) {

    const size = 300;
    const segments = 180;

    const vertices = [];
    const colors = [];
    const indices = [];

    const lowColor = new THREE.Color(0x243f2a);
    const middleColor = new THREE.Color(0x547d3d);
    const highColor = new THREE.Color(0x788b55);

    const step = size / segments;


    // Generate vertices

    for (let z = 0; z <= segments; z++) {

        for (let x = 0; x <= segments; x++) {

            const worldX = -size / 2 + x * step;
            const worldZ = -size / 2 + z * step;

            const height = terrainHeight(
                worldX,
                worldZ
            );

            vertices.push(
                worldX,
                height,
                worldZ
            );


            // Terrain colouring

            const color = new THREE.Color();

            if (height < 0) {

                color.copy(lowColor).lerp(
                    middleColor,
                    (height + 8) / 8
                );

            } else {

                color.copy(middleColor).lerp(
                    highColor,
                    Math.min(height / 8, 1)
                );

            }

            colors.push(
                color.r,
                color.g,
                color.b
            );
        }
    }


    // Generate triangle indices

    for (let z = 0; z < segments; z++) {

        for (let x = 0; x < segments; x++) {

            const a = z * (segments + 1) + x;
            const b = a + segments + 1;

            indices.push(
                a, b, a + 1,
                a + 1, b, b + 1
            );
        }
    }


    // Build geometry

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(vertices, 3)
    );

    geometry.setAttribute(
        'color',
        new THREE.Float32BufferAttribute(colors, 3)
    );

    geometry.setIndex(indices);

    geometry.computeVertexNormals();


    // Build material

    const material = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 1
    });


    // Create mesh

    const terrain = new THREE.Mesh(
        geometry,
        material
    );

    terrain.receiveShadow = true;

    scene.add(terrain);

    return terrain;
}
