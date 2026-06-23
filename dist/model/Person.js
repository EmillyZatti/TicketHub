"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name, age, cpf) {
        this.name = name;
        this.age = age;
        this.cpf = cpf;
    }
    setName(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
    setAge(age) {
        this.age = age;
    }
    getAge() {
        return this.age;
    }
    setCpf(cpf) {
        this.cpf = cpf;
    }
    getCpf() {
        return this.cpf;
    }
    toString() {
        return `
      Nome: ${this.getName()}
      Idade: ${this.getAge()}
      CPF: ${this.getCpf()}
    `;
    }
}
exports.default = Person;
//# sourceMappingURL=Person.js.map