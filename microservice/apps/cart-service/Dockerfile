FROM node:18-alpine

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

RUN npm run build cart-service

EXPOSE 50001

CMD ["npm", "run", "start:prod"]

