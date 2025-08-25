FROM nginx:1.27-alpine

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy static assets
COPY . /usr/share/nginx/html

# Expose port
EXPOSE 80

# Healthcheck (simple TCP)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s CMD nc -z localhost 80 || exit 1


