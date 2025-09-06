FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev
COPY . .
ENV PORT=3001
EXPOSE 3001
CMD ["npm", "start"]