// ==========================================
// SECTION 01: PLAYER CONTROLLER
// ==========================================

import * as THREE from
    'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

import { terrainHeight } from '../environment/Terrain.js';


export class Player {

    constructor(camera, input, colliders) {

        this.camera = camera;
        this.input = input;
        this.colliders = colliders;


        // Position

        this.position = new THREE.Vector3(
            0,
            terrainHeight(0, 8),
            8
        );


        // Camera rotation

        this.yaw = 0;
        this.pitch = 0;

        this.sensitivity = 0.002;


        // Movement

        this.walkSpeed = 5.5;
        this.sprintSpeed = 9;

        this.verticalVelocity = 0;

        this.gravity = 20;
        this.jumpStrength = 7.5;

        this.eyeHeight = 1.7;

        this.grounded = true;

        this.radius = 0.45;

    }


    // ======================================
    // SECTION 02: UPDATE
    // ======================================

    update(delta) {

        // Mouse look

        const mouse = this.input.consumeMouse();

        this.yaw -= mouse.x * this.sensitivity;

        this.pitch -= mouse.y * this.sensitivity;

        this.pitch = THREE.MathUtils.clamp(
            this.pitch,
            -Math.PI / 2 + 0.05,
            Math.PI / 2 - 0.05
        );


        // Movement directions

        const forward = new THREE.Vector3(
            -Math.sin(this.yaw),
            0,
            -Math.cos(this.yaw)
        );

        const right = new THREE.Vector3(
            Math.cos(this.yaw),
            0,
            -Math.sin(this.yaw)
        );


        // Keyboard movement

        let moveX = 0;
        let moveZ = 0;

        if (this.input.isDown('KeyW')) moveZ += 1;
        if (this.input.isDown('KeyS')) moveZ -= 1;

        if (this.input.isDown('KeyD')) moveX += 1;
        if (this.input.isDown('KeyA')) moveX -= 1;


        const direction = new THREE.Vector3();

        direction.addScaledVector(right, moveX);

        direction.addScaledVector(forward, moveZ);


        if (direction.lengthSq() > 0) {

            direction.normalize();

        }


        // Sprinting

        const sprinting =
            this.input.isDown('ShiftLeft') ||
            this.input.isDown('ShiftRight');

        const speed = sprinting
            ? this.sprintSpeed
            : this.walkSpeed;


        // Calculate horizontal movement

        const nextX =
            this.position.x +
            direction.x * speed * delta;

        const nextZ =
            this.position.z +
            direction.z * speed * delta;


        // Collision detection

        let resolvedX = nextX;
        let resolvedZ = nextZ;

        for (const obstacle of this.colliders) {

            const dx = resolvedX - obstacle.x;
            const dz = resolvedZ - obstacle.z;

            const distance = Math.sqrt(
                dx * dx + dz * dz
            );

            const minimumDistance =
                obstacle.radius + this.radius;

            if (
                distance < minimumDistance &&
                distance > 0
            ) {

                const push = minimumDistance - distance;

                resolvedX += (dx / distance) * push;
                resolvedZ += (dz / distance) * push;

            }

        }


        this.position.x = resolvedX;
        this.position.z = resolvedZ;


        // Jumping

        if (
            this.input.consumePress('Space') &&
            this.grounded
        ) {

            this.verticalVelocity = this.jumpStrength;

            this.grounded = false;

        }


        // Gravity

        this.verticalVelocity -= this.gravity * delta;

        this.position.y += this.verticalVelocity * delta;


        // Ground collision

        const ground = terrainHeight(
            this.position.x,
            this.position.z
        );

        if (this.position.y <= ground) {

            this.position.y = ground;

            this.verticalVelocity = 0;

            this.grounded = true;

        }


        // Update camera

        this.camera.position.set(
            this.position.x,
            this.position.y + this.eyeHeight,
            this.position.z
        );

        this.camera.rotation.order = 'YXZ';

        this.camera.rotation.y = this.yaw;

        this.camera.rotation.x = this.pitch;

    }

}
