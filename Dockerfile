FROM node:20-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --production
COPY server.js calculator.html ./
EXPOSE 5000
CMD ["node", "server.js"]  