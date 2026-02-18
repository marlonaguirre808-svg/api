const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/usuario') {

        const usuario = {
            nombre: 'Oscar',
            edad: 30,
            profesion: 'Desarrollador'
        };

        const data = JSON.stringify(usuario);

        res.writeHead(200, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        });

        res.end(data);

    } else {

        res.writeHead(404, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        });

        res.end(JSON.stringify({ mensaje: 'Ruta no encontrada' }));

    }

});

server.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
