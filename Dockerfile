FROM node:18

WORKDIR /app

COPY index.html .
COPY images ./images
COPY server.js .
COPY styles.css .
COPY package.json .
COPY package-lock.json .

RUN npm install

EXPOSE 8000

CMD ["node", "server.js"]