(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.CodexFormats = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var formats = {
    "codex-access": { label: "AccessToken", keys: ["access_token", "accessToken"] },
    "codex-refresh": { label: "RefreshToken", keys: ["refresh_token", "refreshToken"] },
    "codex-cookie": {
      label: "RefreshCookie",
      keys: ["refresh_cookie", "refreshCookie", "refresh-cookie"]
    }
  };

  function extractCodexToken(format, account) {
    var definition = formats[format];
    if (!definition) return { error: "未知 Codex 格式" };
    for (var i = 0; i < definition.keys.length; i++) {
      var value = account && account[definition.keys[i]];
      if (typeof value === "string" && value.trim()) return { value: value.trim() };
    }
    return { error: "缺少 " + definition.label };
  }

  function isCodexFormat(format) {
    return Boolean(formats[format]);
  }

  function normalizeCodexAccounts(input) {
    var source = Array.isArray(input) ? input : [input];
    var accounts = [];
    source.forEach(function (item) {
      if (item && Array.isArray(item.accounts)) accounts = accounts.concat(item.accounts);
      else if (item && typeof item === "object") accounts.push(item);
    });
    return accounts.map(function (account) {
      if (!account.credentials || typeof account.credentials !== "object") return account;
      return Object.assign({}, account.extra || {}, account, account.credentials);
    });
  }

  return {
    extractCodexToken: extractCodexToken,
    isCodexFormat: isCodexFormat,
    normalizeCodexAccounts: normalizeCodexAccounts
  };
});
