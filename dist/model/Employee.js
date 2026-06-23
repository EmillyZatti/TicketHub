"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Person_1 = __importDefault(require("./Person"));
class Employee extends Person_1.default {
    constructor(name, age, cpf) {
        super(name, age, cpf);
    }
}
exports.default = Employee;
//# sourceMappingURL=Employee.js.map