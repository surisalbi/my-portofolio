# Gunakan base image Node.js
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy file package.json dan install dependencies
COPY package*.json ./
RUN npm install --production

# Copy semua file proyek
COPY . .

# Jalankan aplikasi
CMD ["npm", "start"]

# Expose port yang digunakan aplikasi
EXPOSE 8080
