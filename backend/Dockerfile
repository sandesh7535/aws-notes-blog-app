FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

# Expose backend port
EXPOSE 5000

# Wait for DB to be ready before starting the app (docker-compose handles this usually, but good practice)
CMD ["npm", "run", "dev"]
