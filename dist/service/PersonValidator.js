"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const MyError_1 = __importDefault(require("./MyError"));
class PersonValidator {
    validate(person) {
        this.validateName(person.getName());
        this.validateAge(person.getAge().toString());
        this.validateCPF(person.getCpf());
        return true;
    }
    validateName(name) {
        if (!name || name.trim().length === 0) {
            throw new Error(`Nome invalido: nao pode ser vazio`);
        }
        const noNumbersRegex = /^[^\d]+$/;
        if (!noNumbersRegex.test(name)) {
            throw new MyError_1.default(`Nome invalido: nao pode conter numeros.`);
        }
    }
    validateCPF(cpf) {
        const onlyNumbersRegex = /^\d{11}$/;
        if (!cpf) {
            throw new MyError_1.default(`CPF nao pode ser vazio`);
        }
        if (!onlyNumbersRegex.test(cpf)) {
            throw new MyError_1.default(`CPF invalido!`);
        }
    }
    validateAge(age) {
        const onlyNumbersRegex = /^\d{1,3}$/;
        if (!onlyNumbersRegex.test(age)) {
            throw new MyError_1.default("Idade Invalida!");
        }
        if (Number(age) < 18) {
            throw new MyError_1.default(`Cliente deve ser maior de idade!`);
        }
    }
}
exports.default = PersonValidator;
//# sourceMappingURL=PersonValidator.js.map