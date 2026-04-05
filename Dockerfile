# Use a lightweight Node.js base image
FROM node:16-alpine AS build

# Set the working directory
WORKDIR /app

# Copy the package.json and package-lock.json files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build the React app
RUN npm run build

# Use a lightweight Python base image for the production stage
FROM python:3.9-slim

# Set the working directory
WORKDIR /app

# Copy the built React app from the previous stage
COPY --from=build /app/build /app/build

# Install the Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Set the environment variables
ENV PORT=8000
ENV DATABASE_URL=postgresql://user:password@host:5432/database

# Expose the port
EXPOSE $PORT

# Start the server
CMD ["python", "main.py"]