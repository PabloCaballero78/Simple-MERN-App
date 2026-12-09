const mongoose = require("mongoose");
// Sin base de datos en las pruebas: no crear colecciones ni indices
mongoose.set("autoCreate", false);
mongoose.set("autoIndex", false);

const test = require("node:test");
const assert = require("node:assert");

test("El modelo Person tiene los campos requeridos", () => {
  const Person = require("../models/Person");
  const campos = Object.keys(Person.schema.paths);
  assert.ok(campos.includes("name"));
  assert.ok(campos.includes("email"));
  assert.ok(campos.includes("password"));
});

test("Un email invalido no pasa la validacion", () => {
  const Person = require("../models/Person");
  const p = new Person({ name: "Juan", email: "correo-malo", password: "123" });
  const error = p.validateSync();
  assert.ok(error && error.errors.email);
});

test("Las rutas de people cargan correctamente", () => {
  const router = require("../routes/people");
  assert.strictEqual(typeof router, "function");
});
