class Character extends MovableObject {

    height = 300;
    y = 130;
    world;
    speed = 10;

    IMAGES_WALKING = [
        "./img/2_character_pepe/2_walk/W-21.png",
        "./img/2_character_pepe/2_walk/W-22.png",
        "./img/2_character_pepe/2_walk/W-23.png",
        "./img/2_character_pepe/2_walk/W-24.png",
        "./img/2_character_pepe/2_walk/W-25.png",
        "./img/2_character_pepe/2_walk/W-26.png"
    ];

    constructor() {
        super().loadImage("./img/2_character_pepe/2_walk/W-21.png");
        this.loadImages(this.IMAGES_WALKING);

        this.animate();
    }

    animate() {
        setInterval(() => {
            if (this.world.keyboard.right && this.x<this.world.level.level_end_x) {
                this.x += this.speed;
                this.otherDirection=false;
            }
            if (this.world.keyboard.left && this.x>0) {
                this.x -= this.speed;
                this.otherDirection=true;
            }
            this.world.camera_x=-this.x+100;

        }, 1000 / 60);


        setInterval(() => {
            if ((this.world.keyboard.right)|| (this.world.keyboard.left)) {

                //Walk animation
                let i = this.currentImage % this.IMAGES_WALKING.length;
                //i==0,1,2,3,4,5,6,0,1,2,3,4,5,6......
                let path = this.IMAGES_WALKING[i];
                this.img = this.imageCache[path];
                this.currentImage++;//am anfang ==0
            }
        }, 100);
    }

    jump() {

    }
}