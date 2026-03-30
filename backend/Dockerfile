FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

# Expose backend port
EXPOSE 5000

# Start the application in production mode
CMD ["node", "server.js"]
