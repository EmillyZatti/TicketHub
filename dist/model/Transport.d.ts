import Client from "./Client";
export declare abstract class Transport {
    abstract getPrice(): number;
    abstract toString(): string;
    protected model: string;
    protected seats: (Client | null)[];
    private capacity;
    private transportType;
    protected price: number;
    constructor(model: string, capacity: number, transportType: string);
    getModel(): string;
    setModel(model: string): void;
    getSeats(): (Client | null)[];
    getCapacity(): number;
    setCapacity(capacity: number): void;
    getTransportType(): string;
    setTransportType(transportType: string): void;
    showSeats(): void;
    reservationSeat(client: Client, seatNumber: number): boolean;
}
//# sourceMappingURL=Transport.d.ts.map