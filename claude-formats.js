(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.ClaudeFormats = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var separator = "----";

  function extractClaudeSessionKey(line) {
    var normalized = String(line || "").trim().replace(/^卡号\s*[：:]\s*/, "");
    var parts = normalized.split(separator);
    if ((parts.length !== 3 && parts.length !== 4) ||
        !parts[0].trim() || !parts[1].trim() || !parts[2].trim()) {
      return { error: "格式错误，应为 邮箱----密码----sessionKey" };
    }

    var sessionKey = parts[2].trim();
    if (sessionKey.indexOf("sk-ant-sid") !== 0) {
      return { error: "第三段不是有效的 Claude sessionKey" };
    }

    return { value: sessionKey };
  }

  return {
    extractClaudeSessionKey: extractClaudeSessionKey
  };
});
