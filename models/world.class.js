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
        new BackgroundObject("./img/5_background/layers/1_first_layer/1.png",0,80)
    ]
    canvas;
    ctx;


    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.draw();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.addToMap(this.character);

        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.clouds);
        this.addObjectsToMap(this.backgroundObjects);

        // this.enemies.forEach(enemy => {
        //     this.addToMap(enemy);
        // });

        // this.clouds.forEach(cloud => {
        //     this.addToMap(cloud);
        // });

        // this.backgroundObjects.forEach(bgo => {
        //     this.addToMap(bgo);
        // });

        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    addObjectsToMap(objects){
        objects.forEach(object => {
            this.addToMap(object);
        });
    }

    addToMap(movingObj) {
        this.ctx.drawImage(movingObj.img, movingObj.x, movingObj.y, movingObj.width, movingObj.height);

    }
}