
const express = require('express');
const router = express.Router();
const conexao = require('../config/conexao');

// Listar salas
router.get('/', (req, res) => {
    db.query('SELECT * FROM salas', (erro, resultados) => {
        if (erro) throw erro;
        res.render('salas', { salas: resultados });
    });
});

// Cadastrar sala
router.post('/cadastrar', (req, res) => {
    const { nome_sala, descricao } = req.body;

    const sql = `INSERT INTO salas
    (nome_sala, descricao) VALUES (?, ?)`;

    db.query(sql, [nome_sala, descricao], (erro) => {
        if (erro) throw erro;
        res.redirect('/salas');
    });
});

// Excluir sala
router.get('/excluir/:id', (req, res) => {
    db.query(
        'DELETE FROM salas WHERE id_sala = ?',
        [req.params.id],
        (erro) => {
            if (erro) throw erro;
            res.redirect('/salas');
        }
    );
});

module.exports = router;