class World {
    character = new Character();
    level = level1;
    canvas;
    ctx;
    keyboard;
    camera_x = 0;
    statusBar=new StatusBar();
    throwableObjects=[new ThrowableObject()];

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.checkCollisions();
    }

    setWorld() {
        this.character.world = this;
    }

    checkCollisions() {
        setInterval(() => {
            this.level.enemies.forEach((enemy) => {
                if (this.character.isColliding(enemy)) {
                    this.character.hit();
                    this.statusBar.setPercentage(this.character.energy);
                }
            });
        }, 200);
    }    

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.backgroundObjects);
        this.ctx.translate(- this.camera_x, 0);
        //----Space for fixed objects--------
        this.addToMap(this.statusBar);
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.clouds);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.throwableObjects);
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
            this.flipImage(movingObj);
        }

        movingObj.draw(this.ctx);
        movingObj.drawFrame(this.ctx);

        if (movingObj.otherDirection) {
            this.flipImageBack(movingObj);
        }
    }

    flipImage(movingObj) {
        this.ctx.save();
        this.ctx.translate(movingObj.width, 0);
        this.ctx.scale(-1, 1);
        movingObj.x = movingObj.x * -1;
    }

    flipImageBack(movingObj) {
        movingObj.x = movingObj.x * -1;
        this.ctx.restore();
    }
}