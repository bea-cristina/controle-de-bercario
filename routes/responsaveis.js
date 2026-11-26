
const express = require('express');
const router = express.Router();
const conexao = require('../config/conexao');


router.get('/', (req, res) => {

    conexao.query('SELECT * FROM responsaveis', (erro, resultados) => {

        if (erro) {
            return res.send('Erro ao buscar responsáveis');
        }

        res.render('responsaveis', { responsaveis: resultados });

    });

});

router.post('/cadastrar', (req, res) => {

    const { nome, telefone, email, endereco } = req.body;

    const sql = `INSERT INTO responsaveis
    (nome, telefone, email, endereco) VALUES (?, ?, ?, ?)`;

    conexao.query(sql, [nome, telefone, email, endereco], (erro) => {

        if (erro) {
            return res.send('Erro ao cadastrar responsável');
        }

        res.redirect('/responsaveis');

    });

});


router.post('/excluir/:id', (req, res) => {

    const id = req.params.id;

    conexao.query(
        'DELETE FROM responsaveis WHERE id_responsavel = ?',
        [id],
        (erro) => {

            if (erro) {
                return res.send('Não foi possível excluir. Verifique se existe algum bebê ligado a este responsável.');
            }

            res.redirect('/responsaveis');

        }
    );

});

module.exports = router;