import { describe, expect, it, vi, afterEach } from "vitest";
import { MyGame, Rectangle } from "./MyGame.js";

describe("MyGame", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("initializes one instance of every shape", () => {
        const game = new MyGame();

        game.init();

        expect(game.shapeCount).toBe(7);
    });

    it("limits large delta times to 0.05 seconds", () => {
        const game = new MyGame();
        game.init();

        game.update(10);

        const rectangles = (
            game as unknown as { rectangles: Array<{ x: number; y: number }> }
        ).rectangles;

        expect(rectangles[0].x).toBe(55);
        expect(rectangles[0].y).toBe(85);
    });

    it("adds a rectangle at the clicked position with deterministic random values", () => {
        vi.spyOn(Math, "random").mockReturnValue(0);
        const game = new MyGame();

        game.onMouseClick(123, 456);

        expect(game.shapeCount).toBe(1);
        const rectangles = (
            game as unknown as { rectangles: Array<{ x: number; y: number }> }
        ).rectangles;
        expect(rectangles[0].x).toBe(123);
        expect(rectangles[0].y).toBe(456);
    });
});

describe("Rectangle", () => {
    it("bounces off the right wall", () => {
        const rectangle = new Rectangle({
            x: 790,
            y: 200,
            width: 20,
            height: 20,
            speedX: 100,
            speedY: 0,
            color: "red",
        });

        rectangle.update(0.05);

        expect(
            (
                rectangle as unknown as {
                    x: number;
                    y: number;
                    speedX: number;
                    speedY: number;
                }
            ).speedX,
        ).toBe(-100);
    });
});
