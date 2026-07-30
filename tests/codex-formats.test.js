const assert = require("node:assert/strict");
const test = require("node:test");

const { extractCodexToken, normalizeCodexAccounts } = require("../codex-formats");

test("extracts Codex AccessToken from snake_case exports", function () {
  const result = extractCodexToken("codex-access", {
    access_token: "access-value",
    refresh_token: "refresh-value"
  });

  assert.deepEqual(result, { value: "access-value" });
});

test("extracts Codex RefreshToken from camelCase exports", function () {
  const result = extractCodexToken("codex-refresh", {
    accessToken: "access-value",
    refreshToken: "refresh-value"
  });

  assert.deepEqual(result, { value: "refresh-value" });
});

test("extracts Codex RefreshCookie using common field aliases", function () {
  assert.deepEqual(
    extractCodexToken("codex-cookie", { refresh_cookie: "cookie-value" }),
    { value: "cookie-value" }
  );
  assert.deepEqual(
    extractCodexToken("codex-cookie", { refreshCookie: "camel-cookie" }),
    { value: "camel-cookie" }
  );
});

test("reports a missing selected Codex credential without leaking other values", function () {
  const result = extractCodexToken("codex-cookie", {
    access_token: "sensitive-access",
    refresh_token: "sensitive-refresh"
  });

  assert.deepEqual(result, { error: "缺少 RefreshCookie" });
  assert.doesNotMatch(JSON.stringify(result), /sensitive/);
});

test("expands accounts[].credentials exports into extractable accounts", function () {
  const accounts = normalizeCodexAccounts([{
    type: "account-export",
    accounts: [{
      name: "account-one",
      platform: "codex",
      credentials: {
        access_token: "nested-access",
        refresh_token: "nested-refresh"
      },
      extra: { email: "one@example.com" }
    }]
  }]);

  assert.equal(accounts.length, 1);
  assert.equal(accounts[0].name, "account-one");
  assert.equal(accounts[0].email, "one@example.com");
  assert.deepEqual(extractCodexToken("codex-access", accounts[0]), {
    value: "nested-access"
  });
  assert.deepEqual(extractCodexToken("codex-refresh", accounts[0]), {
    value: "nested-refresh"
  });
});

test("keeps flat Codex account arrays compatible", function () {
  const accounts = normalizeCodexAccounts([{
    access_token: "flat-access",
    refresh_token: "flat-refresh"
  }]);

  assert.equal(accounts.length, 1);
  assert.equal(accounts[0].access_token, "flat-access");
});
