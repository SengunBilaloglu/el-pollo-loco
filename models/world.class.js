class World {
    character = new Character();
    level = level1;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
    }

    setWorld() {
        this.character.world = this;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.clouds);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.enemies);


        this.ctx.translate(-this.camera_x, 0);

        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    addObjectsToMap(objects) {
        objects.forEach(object => {
            this.addToMap(object);
        });
    }

    addToMap(movingObj) {
        if (movingObj.otherDirection) {
            this.ctx.save();
            this.ctx.translate(movingObj.width, 0);
            this.ctx.scale(-1, 1);
            movingObj.x = movingObj.x * -1;
        }
        this.ctx.beginPath();
        this.ctx.lineWidth = "5";
        this.ctx.strokeStyle = "blue";
        this.ctx.rect(movingObj.x, movingObj.y, movingObj.width, movingObj.height);
        this.ctx.stroke();

        movingObj.draw(this.ctx);
        
        if (movingObj.otherDirection) {
            movingObj.x = movingObj.x * -1;
            this.ctx.restore();
        }
    }
}