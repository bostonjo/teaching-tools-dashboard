# Dockerfile mirroring Claude Artifact environment
FROM node:18-alpine

WORKDIR /app

# Install dependencies first for better caching
COPY package*.json ./
RUN npm install

# Copy application files
COPY . .

# Expose port 3000 (standard for React dev server)
EXPOSE 3000

# Start the development server
CMD ["npm", "start"]
