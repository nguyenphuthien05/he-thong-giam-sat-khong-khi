require('dotenv').config(); 

const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const apiRoutes = require('./src/routes/api');
const setupSockets = require('./src/sockets/socket');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', apiRoutes);

const server = http.createServer(app);
const io = new Server(server);


setupSockets(io);

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server đang chạy tại: http://localhost:${PORT}`);
});