import assert from "node:assert/strict";
import test from "node:test";
import { validateCheckout, validateRegister } from "./validators";

test("注册会拦住太短的密码和不一致的确认密码", () => {
  const result = validateRegister({
    username: "小明",
    nickname: "明",
    phone: "123",
    password: "123",
    confirmPassword: "1234",
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.match(result.fieldErrors.password ?? "", /6/);
    assert.match(result.fieldErrors.confirmPassword ?? "", /不一致/);
    assert.match(result.fieldErrors.phone ?? "", /11/);
  }
});

test("结算要求手机号和够长的地址", () => {
  const bad = validateCheckout({
    contactName: "小明",
    phone: "1380013800",
    address: "512",
    note: "",
  });
  assert.equal(bad.ok, false);

  const good = validateCheckout({
    contactName: "小明",
    phone: "13800138000",
    address: "3号宿舍楼512",
    note: "少辣",
  });
  assert.equal(good.ok, true);
});
