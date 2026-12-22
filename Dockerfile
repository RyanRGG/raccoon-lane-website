FROM nginx:stable-alpine

ENV PORT=8080
ENV HSTS_ENABLED=0
ENV NGINX_ENVSUBST_FILTER="^(PORT|HSTS_ENABLED)$"

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY *.html /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 8080
