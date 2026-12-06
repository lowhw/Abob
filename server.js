// server.js
const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');

const app = express();
const server = createServer(app);
const io = new Server(server);

// Этот маршрут нужен, чтобы при открытии основного URL-адреса проекта
// отображалась какая-то страница, а не ошибка.
app.get('/', (req, res) => {
  res.send('<h1>Сервер мессенджера работает!</h1>');
});

// Обработка подключений по WebSocket
io.on('connection', (socket) => {
  console.log('Пользователь подключился:', socket.id);

  // Слушаем событие 'chat message' от клиента
  socket.on('chat message', (msg) => {
    // Отправляем полученное сообщение всем подключенным клиентам
    io.emit('chat message', msg);
  });

  // Обработка отключения
  socket.on('disconnect', () => {
    console.log('Пользователь отключился:', socket.id);
  });
});

// Запуск сервера. Glitch требует, чтобы сервер слушал порт 3000 и адрес 0.0.0.0
const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
