const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");

const dockerfile = fs.readFileSync("Dockerfile", "utf8");
const compose = fs.readFileSync("docker-compose.yml", "utf8");

test("Docker image serves only the static converter on nginx port 80", function () {
  assert.match(dockerfile, /FROM nginx:alpine/);
  assert.match(dockerfile, /COPY index\.html \/usr\/share\/nginx\/html\/index\.html/);
  assert.match(dockerfile, /COPY codex-formats\.js \/usr\/share\/nginx\/html\/codex-formats\.js/);
  assert.match(dockerfile, /COPY claude-formats\.js \/usr\/share\/nginx\/html\/claude-formats\.js/);
});

test("Compose publishes the converter on host port 8008", function () {
  assert.match(compose, /ports:\s*\n\s*- "8008:80"/);
  assert.match(compose, /restart:\s*unless-stopped/);
});
