
const express = require('express');
const app = express();

const bebes = require('./routes/bebes');
const responsaveis = require('./routes/responsaveis');
const funcionarios = require('./routes/funcionarios');
const salas = require('./routes/salas');
const registros = require('./routes/registros');
const usuarios = require('./routes/usuarios');

app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use('/bebes', bebes);
app.use('/responsaveis', responsaveis);
app.use('/funcionarios', funcionarios);
app.use('/salas', salas);
app.use('/registros', registros);
app.use('/usuarios', usuarios);

app.get('/', (req, res) => {
    res.send('Sistema Controle de Berçário funcionando!');
});
app.get('/', (req, res) => {
    res.render('inicio');
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});

