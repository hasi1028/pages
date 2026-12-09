import GameObject from './GameObject.js';

/** Background class for primary background
 * 
 */
export class GameEnvBackground extends GameObject {
    constructor(data = null, gameEnv = null) {
        super(gameEnv);
        
        // Use provided data.src if passed, otherwise default to your image URL
        const imageSrc = (data && data.src) 
            ? data.src 
            : 'https://tse3.mm.bing.net/th/id/OIP.CRdYDWvhlw7svGr-ADPm-gHaI2?r=0&rs=1&pid=ImgDetMain&o=7&rm=3';

        if (imageSrc) {
            this.image = new Image();
            this.image.src = imageSrc;
        } else {
            this.image = null;
        }
    }

    update() {
        this.draw();
    }

    draw() {
        const ctx = this.gameEnv.ctx;
        const width = this.gameEnv.innerWidth;
        const height = this.gameEnv.innerHeight;

        if (this.image) {
            // Draw the background image scaled to the canvas size
            ctx.drawImage(this.image, 0, 0, width, height);
        } else {
            // Fill the canvas with fillstyle color if no image is provided
            ctx.fillStyle = '#063970';
            ctx.fillRect(0, 0, width, height);
        }
    }

    /** For primary background, resize is the same as draw
     *
     */
    resize() {
        this.draw();
    }

    /** Destroy Game Object
     * remove object from this.gameEnv.gameObjects array
     */
    destroy() {
        const index = this.gameEnv.gameObjects.indexOf(this);
        if (index !== -1) {
            this.gameEnv.gameObjects.splice(index, 1);
        }
    }
    
}

export default GameEnvBackground;