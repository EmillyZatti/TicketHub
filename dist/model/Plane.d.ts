import { Transport } from "./Transport";
export default class Plane extends Transport {
    constructor(model: string, capacity: number, transportType: string);
    getPrice(): number;
    setPrice(price: number): void;
    toString(): string;
}
//# sourceMappingURL=Plane.d.ts.map