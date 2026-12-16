import { Game, GameFramework } from "./index.js";

const WIDTH = 800;
const HEIGHT = 400;
const MAX_DELTA = 0.05;     // verhindert Sprünge nach Tab-Wechsel

const COLORS = ["purple", "blue", "green", "red", "yellow", "orange", "cyan", "pink"];
const SHAPE_TYPES = ["rectangle", "circle", "triangle"] as const;

const random = (min: number, max: number) => Math.random() * (max - min) + min;
const randomFrom = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export interface ShapeOptions {
    x: number;       // Mittelpunkt
    y: number;
    width: number;
    height: number;
    speedX: number;  // Pixel pro Sekunde
    speedY: number;
    color: string;
}

export abstract class Shape {
    protected x: number;
    protected y: number;
    protected speedX: number;
    protected speedY: number;
    protected readonly width: number;
    protected readonly height: number;
    protected readonly color: string;

    constructor(o: ShapeOptions) {
        this.x = o.x;
        this.y = o.y;
        this.width = o.width;
        this.height = o.height;
        this.speedX = o.speedX;
        this.speedY = o.speedY;
        this.color = o.color;
    }

    update(deltaTime: number): void {
        this.x += this.speedX * deltaTime;
        this.y += this.speedY * deltaTime;
        this.bounceOffWalls();
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        this.drawPath(ctx);
        ctx.fill();
    }

    protected abstract drawPath(ctx: CanvasRenderingContext2D): void;

    private bounceOffWalls(): void {
        const hw = this.width / 2;
        const hh = this.height / 2;

        if (this.x < hw)          { this.x = hw;          this.speedX =  Math.abs(this.speedX); }
        if (this.x > WIDTH - hw)  { this.x = WIDTH - hw;  this.speedX = -Math.abs(this.speedX); }
        if (this.y < hh)          { this.y = hh;          this.speedY =  Math.abs(this.speedY); }
        if (this.y > HEIGHT - hh) { this.y = HEIGHT - hh; this.speedY = -Math.abs(this.speedY); }
    }
}

export class Rectangle extends Shape {
    protected drawPath(ctx: CanvasRenderingContext2D): void {
        ctx.rect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);
    }
}

export class Circle extends Shape {
    // width ist der Durchmesser, die Höhe ist immer gleich
    constructor(o: Omit<ShapeOptions, "height">) {
        super({ ...o, height: o.width });
    }

    protected drawPath(ctx: CanvasRenderingContext2D): void {
        ctx.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
    }
}

export class Triangle extends Shape {
    protected drawPath(ctx: CanvasRenderingContext2D): void {
        const hw = this.width / 2;
        const hh = this.height / 2;
        ctx.moveTo(this.x, this.y - hh);        // Spitze
        ctx.lineTo(this.x - hw, this.y + hh);   // links unten
        ctx.lineTo(this.x + hw, this.y + hh);   // rechts unten
        ctx.closePath();
    }
}

export class MyGame extends Game {
    private rectangles: Rectangle[] = [];
    private circles: Circle[] = [];
    private triangles: Triangle[] = [];

    init(): void {
        this.rectangles.push(
            new Rectangle({ x: 50,  y: 75,  width: 100, height: 50,  speedX: 100, speedY: 200, color: "purple" }),
            new Rectangle({ x: 115, y: 40,  width: 30,  height: 80,  speedX: 150, speedY: 300, color: "blue" }),
            new Rectangle({ x: 50,  y: 250, width: 100, height: 100, speedX: 200, speedY: 100, color: "green" }),
        );
        this.circles.push(
            new Circle({ x: 400, y: 200, width: 60, speedX: 300, speedY: 100, color: "red" }),
            new Circle({ x: 200, y: 100, width: 50, speedX: 150, speedY: 200, color: "yellow" }),
        );
        this.triangles.push(
            new Triangle({ x: 600, y: 320, width: 40,  height: 40,  speedX: 200, speedY: 150, color: "orange" }),
            new Triangle({ x: 700, y: 175, width: 100, height: 150, speedX: 100, speedY: 200, color: "cyan" }),
        );
    }

    onMouseClick(x: number, y: number): void {
        const options: ShapeOptions = {
            x,
            y,
            width: random(20, 100),
            height: random(20, 100),
            speedX: random(-300, 300),
            speedY: random(-300, 300),
            color: randomFrom(COLORS),
        };

        switch (randomFrom(SHAPE_TYPES)) {
            case "rectangle": this.rectangles.push(new Rectangle(options)); break;
            case "circle":    this.circles.push(new Circle(options)); break;
            case "triangle":  this.triangles.push(new Triangle(options)); break;
        }
    }

    update(deltaTime: number): void {
        const dt = Math.min(deltaTime, MAX_DELTA);
        for (const shape of this.allShapes()) shape.update(dt);
    }

    render(ctx: CanvasRenderingContext2D): void {
        for (const shape of this.allShapes()) shape.render(ctx);
    }

    private *allShapes(): Generator<Shape> {
        yield* this.rectangles;
        yield* this.circles;
        yield* this.triangles;
    }

    get shapeCount(): number {
        return this.rectangles.length + this.circles.length + this.triangles.length;
    }
}

if (typeof document !== "undefined") {
    const game = new MyGame();
    new GameFramework(game, WIDTH, HEIGHT, "canvas").start();
}