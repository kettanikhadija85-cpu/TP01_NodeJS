
const http = require('http');

// Données des étudiants
const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Bennani', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'Tazi', prenom: 'Salma', filiere: 'WEB' },
    { id: 4, nom: 'Idrissi', prenom: 'Amine', filiere: 'DEV' },
    { id: 5, nom: 'Alaoui', prenom: 'Meryem', filiere: 'WEB' }
];

// Création du serveur
const server = http.createServer((req, res) => {

    // GET /
    if (req.method === 'GET' && req.url === '/') {
        res.end('Bienvenue dans Student API');

    // GET /students
    } else if (req.method === 'GET' && req.url === '/students') {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(students));

    // GET /about
    } else if (req.method === 'GET' && req.url === '/about') {
        res.end('Student API - Application de gestion des étudiants');

    // GET /health
    } else if (req.method === 'GET' && req.url === '/health') {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({
            status: 'OK',
            message: 'Le serveur fonctionne correctement'
        }));

    // Route inconnue
    } else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }

});

// Démarrage du serveur
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Student API lancée sur le port ${PORT}`);
});
