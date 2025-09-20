FROM node:18-alpine

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

RUN npm run build:product-service

EXPOSE 50002:50002

CMD ["node", "dist/apps/product-service/main"]

