import { IValidator } from "../interface/IValidator";
import Client from "../model/Client";
import Person from "../model/Person";
import MyError from "./MyError";

export default class PersonValidator implements IValidator<Client> {
  public validate(person: Person) {
    this.validateName(person.getName());
    this.validateAge(person.getAge().toString());
    this.validateCPF(person.getCpf());
    return true;
  }
  private validateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error(`Nome invalido: nao pode ser vazio`);
    }

    const noNumbersRegex = /^[^\d]+$/;

    if (!noNumbersRegex.test(name)) {
      throw new MyError(`Nome invalido: nao pode conter numeros.`);
    }
  }

  private validateCPF(cpf: string): void {
    const onlyNumbersRegex = /^\d{11}$/;
    if (!cpf) {
      throw new MyError(`CPF nao pode ser vazio`);
    }

    if (!onlyNumbersRegex.test(cpf)) {
      throw new MyError(`CPF invalido!`);
    }
  }

  private validateAge(age: string): void {
    const onlyNumbersRegex = /^\d{1,3}$/;

    if (!onlyNumbersRegex.test(age)) {
      throw new MyError("Idade Invalida!");
    }

    if (Number(age) < 18) {
      throw new MyError(`Cliente deve ser maior de idade!`);
    }
  }
}
