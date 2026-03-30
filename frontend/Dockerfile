FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

# Expose frontend port
EXPOSE 5173

# Start Vite dev server on 0.0.0.0 to make it accessible to host machine
CMD ["npm", "run", "dev", "--", "--host"]
