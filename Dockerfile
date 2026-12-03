FROM nginx:alpine
COPY index.html index.css app.js logo.png Manual_Usuario_Cliente_Huertos_MM.pdf Manual_Administrador_Huertos_MM.pdf /usr/share/nginx/html/
COPY ebooks /usr/share/nginx/html/ebooks/
EXPOSE 8080
CMD ["/bin/sh","-c","sed -i \"s/listen  *80;/listen ${PORT:-8080};/\" /etc/nginx/conf.d/default.conf && sed -i \"s/listen  *\\[::\\]:80;/listen [::]:${PORT:-8080};/\" /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
