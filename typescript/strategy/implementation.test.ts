import assert from "node:assert/strict";
import test from "node:test";
import {
  calculateShipping,
  expressShipping,
  flatRateShipping,
  standardShipping,
  type ShippingPackage,
} from "./implementation.ts";

const boardGame: ShippingPackage = { itemName: "Board Game", weightKg: 3 };

test("Strategy: standardShipping charges $5 base + $1 per kg", () => {
  assert.equal(calculateShipping(boardGame, standardShipping), 8);
});

test("Strategy: expressShipping charges $15 base + $2 per kg", () => {
  assert.equal(calculateShipping(boardGame, expressShipping), 21);
});

test("Strategy: flatRateShipping charges $10 regardless of weight", () => {
  const heavyBox: ShippingPackage = { itemName: "Books", weightKg: 12 };
  assert.equal(calculateShipping(boardGame, flatRateShipping), 10);
  assert.equal(calculateShipping(heavyBox, flatRateShipping), 10);
});
