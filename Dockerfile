#FROM ubuntu:latest
#LABEL authors="oleksandra"
#
#ENTRYPOINT ["top", "-b"]

FROM node:22-bookworm-slim

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD ["npm", "start"]