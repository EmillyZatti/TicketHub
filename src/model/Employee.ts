import Person from "./Person";

export default class Employee extends Person {
  constructor(name: string, age: number, cpf: string) {
    super(name, age, cpf);
  }
}
