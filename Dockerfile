# Breakscale as a static site, for hosts that run a container (Railway).
#
# The app is static after `vite build`: about 2 MB of HTML, JS and CSS, no
# server code. So the image that runs is only Caddy and those files. Every
# compressible file is gzipped once here, at build time, so the server never
# spends CPU compressing per request.

# ---- build ------------------------------------------------------------------
FROM oven/bun:1.4 AS build
WORKDIR /app

# Husky installs git hooks on `bun install`; there is no .git in the image.
ENV HUSKY=0

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .
RUN bun run build \
 && find dist -type f \( -name '*.html' -o -name '*.js' -o -name '*.css' \
      -o -name '*.svg' -o -name '*.json' -o -name '*.txt' -o -name '*.xml' \) \
      -exec gzip -9 -k {} +

# ---- run --------------------------------------------------------------------
FROM caddy:2-alpine
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/dist /srv

# Railway sets PORT; 8080 when run by hand.
ENV PORT=8080
EXPOSE 8080
