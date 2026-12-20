class World {
    character = new Character();
    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken()
    ];
    ctx;


    constructor(canvas){
        this.ctx=canvas.getContext("2d");
        this.draw();
    }


    draw() {
        this.ctx.drawImage(this.character.img, this.character.img.x, this.character.img.y,this.character.width,this.character.height);
    }
}