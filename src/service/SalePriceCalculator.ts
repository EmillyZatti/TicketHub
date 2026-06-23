import { CalculatorOperation } from "../enuns/CalculatorOperation";
import Ticket from "../model/Ticket";

export default class SalePriceCalculator {
  private price: number = 0;
  public calculate(
    ticket: Ticket,
    quantity: number,
    operation: string,
  ): number {
    if (operation === CalculatorOperation.ADICAO) {
      this.price = ticket.getPrice() * quantity;
      return this.price;
    }

    if (operation === CalculatorOperation.SUBTRACAO) {
      this.price = ticket.getPrice() * quantity;
      return this.price;
    }

    return 0;
  }
}
