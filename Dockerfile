
FROM node:18 AS build
WORKDIR /app
COPY . .
RUN npm install || true
RUN mkdir -p build && cp -r frontend/* build/

FROM nginx:alpine
COPY build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
