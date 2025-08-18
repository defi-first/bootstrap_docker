FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
ADD . .
RUN npm install
CMD node index.js