
const express = require('express');
const router = express.Router();
const conexao = require('../config/conexao');

// Página de funcionários
router.get('/', (req, res) => {
    conexao.query('SELECT * FROM funcionarios', (erro, resultados) => {
        if (erro) {
            console.log(erro);
            return res.send('Erro ao buscar funcionários');
        }

        res.render('funcionarios', {
            funcionarios: resultados
        });
    });
});

// Cadastrar funcionário
router.post('/cadastrar', (req, res) => {
    const { nome, cargo, telefone } = req.body;

    const sql = `
        INSERT INTO funcionarios (nome, cargo, telefone)
        VALUES (?, ?, ?)
    `;

    conexao.query(sql, [nome, cargo, telefone], (erro) => {
        if (erro) {
            console.log(erro);
            return res.send('Erro ao cadastrar funcionário');
        }

        res.redirect('/funcionarios');
    });
});

// Excluir funcionário
router.get('/excluir/:id', (req, res) => {
    conexao.query(
        'DELETE FROM funcionarios WHERE id_funcionario = ?',
        [req.params.id],
        (erro) => {
            if (erro) {
                console.log(erro);
                return res.send('Erro ao excluir funcionário');
            }

            res.redirect('/funcionarios');
        }
    );
});

module.exports = router;