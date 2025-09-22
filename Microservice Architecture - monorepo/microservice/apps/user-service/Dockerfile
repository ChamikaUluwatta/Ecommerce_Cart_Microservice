FROM node:18-alpine

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

RUN npm run build:user-service

EXPOSE 50003:50003

CMD ["node", "dist/apps/user-service/main"]

