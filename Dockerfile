FROM node:24-bookworm AS build

WORKDIR /app
COPY package*.json ./
RUN npm ci
RUN npx playwright install --with-deps --only-shell chromium
COPY . .
RUN npm run build

FROM caddy:2-alpine

COPY --from=build /app/dist /usr/share/caddy
EXPOSE 80
