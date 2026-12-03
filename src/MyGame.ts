// MyGame - Example implementation of Game interface

import { Game, GameFramework } from "./index.js";

class Rectangle {
    private x: number;
    private y: number;  
    private speedX: number;
    private speedY: number;
    private color: string;
    private width: number;
    private height: number;

    constructor(x: number, y: number, color: string = "red", speedX: number = 100, speedY: number = 50, width: number = 50, height: number = 50) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speedX = speedX;
        this.speedY = speedY;
        this.width = width;
        this.height = height;
    }

    public update(deltaTime: number): void {
        this.x += deltaTime * this.speedX; // Move right at 100 pixels per second
        this.y += deltaTime * this.speedY; // Move down at 100 pixels per second

        if (this.x < 0)                 { this.x = 0;                 this.speedX = Math.abs(this.speedX); }
        if (this.x > 800 - this.width)  { this.x = 800 - this.width;  this.speedX = -Math.abs(this.speedX); }
        if (this.y < 0)                 { this.y = 0;                 this.speedY = Math.abs(this.speedY); }
        if (this.y > 400 - this.height) { this.y = 400 - this.height; this.speedY = -Math.abs(this.speedY); }
    }

    public render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

class MyGame extends Game {
    private myRec1: Rectangle = new Rectangle(0, 50, "purple", 100, 200, 100, 50);
    private myRec2: Rectangle = new Rectangle(100, 0, "blue", 150, 300, 30, 80);
    private myRec3: Rectangle = new Rectangle(-150, 200, "green", 200, 100, 100, 100);

    init(): void {

    }

    update(deltaTime: number): void {
        this.myRec1.update(deltaTime);
        this.myRec2.update(deltaTime);
        this.myRec3.update(deltaTime);
    }

    render(ctx: CanvasRenderingContext2D): void {
        this.myRec1.render(ctx);
        this.myRec2.render(ctx);
        this.myRec3.render(ctx);
    }
}

const game = new MyGame();
const framework = new GameFramework(game, 800, 400, "canvas");
framework.start();
console.log("test"); 