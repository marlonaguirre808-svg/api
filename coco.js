const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {

    if (req.url === '/carro') {

        const carro = {
            marca: 'Toyota',
            modelo: 'Corolla',
            año: 2020,
            kilometraje: 15000
        };

        const data = JSON.stringify(carro);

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
