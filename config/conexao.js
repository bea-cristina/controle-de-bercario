
require('dotenv').config();

const mysql = require('mysql2');

const conexao = mysql.createConnection({
    host: 'localhost',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar ao banco:', erro);
    } else {
        console.log('Banco conectado com sucesso!');
    }
});

module.exports = conexao;
