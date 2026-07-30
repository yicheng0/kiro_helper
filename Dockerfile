FROM nginx:alpine

COPY index.html /usr/share/nginx/html/index.html
COPY codex-formats.js /usr/share/nginx/html/codex-formats.js
COPY claude-formats.js /usr/share/nginx/html/claude-formats.js

EXPOSE 80
