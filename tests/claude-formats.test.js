const assert = require("node:assert/strict");
const test = require("node:test");

const { extractClaudeSessionKey } = require("../claude-formats");

test("extracts the session key from a card line", function () {
  const result = extractClaudeSessionKey(
    "卡号：person@example.com----password-value----sk-ant-sid02-session-value"
  );

  assert.deepEqual(result, { value: "sk-ant-sid02-session-value" });
});

test("accepts card lines without the optional Chinese label", function () {
  const result = extractClaudeSessionKey(
    "person@example.com----password-value----sk-ant-sid02-session-value"
  );

  assert.deepEqual(result, { value: "sk-ant-sid02-session-value" });
});

test("extracts the session key when a card line has a trailing account field", function () {
  const result = extractClaudeSessionKey(
    "person@example.com----password-value----sk-ant-sid02-session-value----account-value"
  );

  assert.deepEqual(result, { value: "sk-ant-sid02-session-value" });
});

test("rejects malformed card lines without leaking credentials", function () {
  const result = extractClaudeSessionKey(
    "卡号：person@example.com----sensitive-password"
  );

  assert.deepEqual(result, {
    error: "格式错误，应为 邮箱----密码----sessionKey"
  });
  assert.doesNotMatch(JSON.stringify(result), /sensitive-password/);
});

test("rejects values that are not Claude session keys", function () {
  const result = extractClaudeSessionKey(
    "卡号：person@example.com----password-value----not-a-session-key"
  );

  assert.deepEqual(result, { error: "第三段不是有效的 Claude sessionKey" });
});
