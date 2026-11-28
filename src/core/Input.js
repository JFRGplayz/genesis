// ==========================================
// SECTION 01: INPUT SYSTEM
// ==========================================

export class Input {

    constructor() {

        this.keys = new Set();
        this.pressed = new Set();

        this.mouseX = 0;
        this.mouseY = 0;


        // Keyboard input

        window.addEventListener('keydown', (event) => {

            if ([
                'KeyW', 'KeyA', 'KeyS', 'KeyD',
                'Space', 'ShiftLeft', 'ShiftRight'
            ].includes(event.code)) {

                event.preventDefault();
            }

            if (!this.keys.has(event.code)) {
                this.pressed.add(event.code);
            }

            this.keys.add(event.code);

        });


        window.addEventListener('keyup', (event) => {

            this.keys.delete(event.code);

        });


        // Mouse input

        window.addEventListener('mousemove', (event) => {

            if (document.pointerLockElement) {

                this.mouseX += event.movementX;
                this.mouseY += event.movementY;

            }

        });

    }


    // Check whether a key is held

    isDown(code) {

        return this.keys.has(code);

    }


    // Check whether a key was newly pressed

    consumePress(code) {

        if (this.pressed.has(code)) {

            this.pressed.delete(code);

            return true;

        }

        return false;

    }


    // Retrieve mouse movement

    consumeMouse() {

        const movement = {
            x: this.mouseX,
            y: this.mouseY
        };

        this.mouseX = 0;
        this.mouseY = 0;

        return movement;

    }

}
