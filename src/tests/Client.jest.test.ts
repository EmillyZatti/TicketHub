import { expect, test } from "@jest/globals";
import Client from "../model/Client";

test("Teste do nome", () => {
  let client = new Client("Emilly", 21, "10872120902");
  expect(client.getName()).toBe("Emilly");
});

test("Teste de idade", () => {
  let client = new Client("Emilly", 21, "10872120902");
  expect(client.getAge()).toBe(21);
});

test("Teste de CPF", () => {
  let client = new Client("Emilly", 21, "10872120902");
  expect(client.getCpf()).toBe("10872120902");
});
