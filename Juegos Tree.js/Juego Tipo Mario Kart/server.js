const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

let players = {};

io.on('connection', (socket) => {
    console.log('New player connected:', socket.id);

    socket.on('numeroAleatorio', (numeroAleatorio) => {
        console.log("recibido" + numeroAleatorio);
        players[socket.id] = {
            position: { x: 0, y: 0.5, z: 0 },
            rotation: { x: 0, y: 0, z: 0 },
            numeroAleatorio: numeroAleatorio
        };

        console.log("jugador"+players[socket.id].numeroAleatorio)

        socket.emit('updatePlayers', players);
        socket.broadcast.emit('updatePlayers', players);
    });

    socket.emit('updatePlayers', players);

    socket.broadcast.emit('updatePlayers', players);

    socket.on('modelLoaded', () => {
        socket.emit('updatePlayers', players);
    });

    socket.on('update', (data) => {
        if (players[socket.id]) {
            players[socket.id].position = data.position;
            players[socket.id].rotation = data.rotation;
             // Update numeroAleatorio
            socket.broadcast.emit('updatePlayers', players);
        }
    });

    socket.on('disconnect', () => {
        console.log('Player disconnected:', socket.id);
        delete players[socket.id];
        socket.broadcast.emit('removePlayer', socket.id);
    });
});

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'juego.html'));
});

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});