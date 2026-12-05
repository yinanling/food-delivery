import assert from "node:assert/strict";
import test from "node:test";
import { hashPassword, verifyPassword } from "./password";

test("密码哈希可以校验，错误密码不能通过", () => {
  const stored = hashPassword("test-password");
  assert.equal(verifyPassword("test-password", stored), true);
  assert.equal(verifyPassword("wrong-password", stored), false);
  assert.equal(verifyPassword("test-password", "not-a-hash"), false);
});
