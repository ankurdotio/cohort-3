FROM node:22

WORKDIR /app

COPY ./package-lock.json .
COPY ./package.json .

RUN npm install

COPY . .

CMD ["npm","run","dev"]