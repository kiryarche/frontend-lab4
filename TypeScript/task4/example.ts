type Point = {
    x: number;
    y: number;
};

function distance(x1: number, y1: number, x2: number, y2: number): number;
function distance(p1: Point, p2: Point): number;

function distance(
    arg1: number | Point,
    arg2: number | Point,
    arg3?: number,
    arg4?: number
): number {
    let x1: number;
    let y1: number;
    let x2: number;
    let y2: number;

    if (
        typeof arg1 === "number" &&
        typeof arg2 === "number" &&
        typeof arg3 === "number" &&
        typeof arg4 === "number"
    ) {
        x1 = arg1;
        y1 = arg2;
        x2 = arg3;
        y2 = arg4;
    } else if (
        typeof arg1 === "object" &&
        typeof arg2 === "object"
    ) {
        x1 = arg1.x;
        y1 = arg1.y;
        x2 = arg2.x;
        y2 = arg2.y;
    } else {
        throw new Error("Invalid arguments");
    }

    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
}

const d1: number = distance(0, 0, 3, 4);
console.log(d1);

const point1: Point = { x: 0, y: 0 };
const point2: Point = { x: 3, y: 4 };

const d2: number = distance(point1, point2);
console.log(d2);