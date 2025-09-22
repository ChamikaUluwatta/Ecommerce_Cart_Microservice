FROM node:18-alpine as build

RUN npm install -g pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

FROM node:18-alpine as production

RUN npm install -g serve

WORKDIR /app

# Copy built assets from the build stage
COPY --from=build /app/dist ./dist

# Expose the port serve will run on
EXPOSE 3000

# Start the application using serve
CMD ["serve", "-s", "dist", "-l", "3000"]