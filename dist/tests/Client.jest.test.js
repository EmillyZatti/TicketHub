"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const globals_1 = require("@jest/globals");
const Client_1 = __importDefault(require("../model/Client"));
(0, globals_1.test)("Teste do nome", () => {
    let client = new Client_1.default("Emilly", 21, "10872120902");
    (0, globals_1.expect)(client.getName()).toBe("Emilly");
});
(0, globals_1.test)("Teste de idade", () => {
    let client = new Client_1.default("Emilly", 21, "10872120902");
    (0, globals_1.expect)(client.getAge()).toBe(21);
});
(0, globals_1.test)("Teste de CPF", () => {
    let client = new Client_1.default("Emilly", 21, "10872120902");
    (0, globals_1.expect)(client.getCpf()).toBe("10872120902");
});
//# sourceMappingURL=Client.jest.test.js.map