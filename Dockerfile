# Use Node.js 20 Alpine as base image (NestJS 11 requires Node >= 20)
FROM node:20-alpine

# Set working directory
WORKDIR /app2

# Copy package files
COPY package*.json ./
COPY yarn.lock ./
#COPY .env ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy source code
COPY . .

# Build the application
RUN yarn build

# Verify the build output
RUN ls -la dist/src/

# Expose port 3000
EXPOSE 3000

# Start the application
CMD ["node", "dist/src/main.js"]
