FROM nginx:alpine

# Define o diretório de trabalho padrão do Nginx
WORKDIR /usr/share/nginx/html

# Copia os arquivos dos seus projetos para dentro do container
COPY Projeto_Web/ /usr/share/nginx/html/
COPY Projeto_Web/ /usr/share/nginx/html/docs/

# Expõe a porta padrão do Nginx
EXPOSE 80

# Comando padrão do container
CMD ["nginx", "-g", "daemon off;"]
