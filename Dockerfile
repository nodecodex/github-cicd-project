FROM node:22-alpine

# WORKDIR /app
WORKDIR /app

# COPY package*.json ./
COPY package*.json ./

# RUN npm ci

RUN npm ci

# COPY . .
COPY . .

# EXPOSE 3000
EXPOSE 3000

# CMD ["npm", "start"]

CMD [ "npm","start" ]