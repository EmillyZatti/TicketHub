export default class Person {
  constructor(
    private name: string,
    private age: number,
    private cpf: string,
  ) {}

  setName(name: string) {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }

  setAge(age: number) {
    this.age = age;
  }

  getAge(): number {
    return this.age;
  }

  setCpf(cpf: string) {
    this.cpf = cpf;
  }

  getCpf(): string {
    return this.cpf;
  }

  toString(): string {
    return `
      Nome: ${this.getName()}
      Idade: ${this.getAge()}
      CPF: ${this.getCpf()}
    `;
  }
}
