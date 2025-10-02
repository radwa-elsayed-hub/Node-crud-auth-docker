
# Stage 1: Base
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./

# Stage 2: Development (with devDependencies)
FROM base AS dev
RUN npm install   
COPY . .
ENV NODE_ENV=development
EXPOSE 3000
CMD ["npm", "test"]   

# Stage 3: Production (lightweight)
FROM base AS prod
RUN npm install --production   
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "src/server.js"]
