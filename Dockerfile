# Stage 1: Use Nginx to serve static HTML, CSS, JS
FROM nginx:stable-alpine

# Remove the default nginx static files
RUN rm -rf /usr/share/nginx/html/*

# Copy all your HTML, CSS, JS files to the nginx html folder
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]
