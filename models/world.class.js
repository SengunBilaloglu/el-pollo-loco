class World {
    character = new Character();
    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken()
    ];
    clouds = [
        new Cloud()
    ]
    backgroundObjects = [
        new BackgroundObject("./img/5_background/layers/air.png", 0, 80),
        new BackgroundObject("./img/5_background/layers/3_third_layer/1.png", 0, 80),
        new BackgroundObject("./img/5_background/layers/2_second_layer/1.png", 0, 80),
        new BackgroundObject("./img/5_background/layers/1_first_layer/1.png", 0, 80),
        new BackgroundObject("./img/5_background/layers/air.png", 720, 80),
        new BackgroundObject("./img/5_background/layers/3_third_layer/2.png", 720, 80),
        new BackgroundObject("./img/5_background/layers/2_second_layer/2.png", 720, 80),
        new BackgroundObject("./img/5_background/layers/1_first_layer/2.png", 720, 80)
    ]

    canvas;
    ctx;
    keyboard;
    camera_x=0;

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

        this.ctx.translate(this.camera_x,0);

        this.addObjectsToMap(this.backgroundObjects);
        this.addToMap(this.character);
        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.clouds);

        this.ctx.translate(-this.camera_x,0);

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
        this.ctx.drawImage(movingObj.img, movingObj.x, movingObj.y, movingObj.width, movingObj.height);
        if (movingObj.otherDirection) {
            movingObj.x = movingObj.x * -1;
            this.ctx.restore();
        }
    }
}