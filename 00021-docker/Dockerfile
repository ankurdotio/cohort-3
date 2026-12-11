# Stage 1.
FROM node:24-slim AS neha

WORKDIR /rohan

COPY ./package-lock.json .
COPY ./package.json .

RUN npm install
RUN npm run build

COPY . .

# Stage 2.
FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /app

COPY --from=neha /rohan .

CMD ["/app/dist/server.js"]