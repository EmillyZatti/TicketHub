import { Transport } from "./Transport";
export default class Bus extends Transport {
    constructor(model: string, capacity: number, transportType: string);
    getPrice(): number;
    setPrice(price: number): void;
    toString(): string;
}
//# sourceMappingURL=Bus.d.ts.map