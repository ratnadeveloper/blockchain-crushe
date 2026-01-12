FROM node:20-alpine

WORKDIR /app

RUN npm install -g serve@14

COPY hanzoFlux ./hanzoFlux

ENV PORT=8080
EXPOSE 8080

CMD ["sh", "-c", "serve -s hanzoFlux -l tcp://0.0.0.0:${PORT}"]
