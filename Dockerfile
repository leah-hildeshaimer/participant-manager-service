FROM node:20

WORKDIR /app

RUN apt-get update && apt-get install -y ca-certificates openssl

COPY package*.json ./
RUN npm install

COPY . .

ENV NODE_TLS_REJECT_UNAUTHORIZED=0

RUN npx prisma generate

CMD ["npm", "run", "dev"]