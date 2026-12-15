FROM node:26-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ARG NEXT_PUBLIC_BACKEND_SERVER=http://backend:4000/api
ENV NEXT_PUBLIC_BACKEND_SERVER=$NEXT_PUBLIC_BACKEND_SERVER

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]