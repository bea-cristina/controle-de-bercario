
const express = require('express');
const router = express.Router();
const conexao = require('../config/conexao');
const bcrypt = require('bcrypt');


router.get('/', (req, res) => {
    db.query('SELECT id_usuario, nome, email FROM usuarios',
        (erro, resultados) => {
            if (erro) throw erro;

            res.render('usuarios', {
                usuarios: resultados,
                mensagem: ''
            });
        });
});


router.post('/cadastrar', async (req, res) => {
    const { nome, email, senha } = req.body;

    try {
        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const sql = `INSERT INTO usuarios
        (nome, email, senha) VALUES (?, ?, ?)`;

        db.query(sql, [nome, email, senhaCriptografada],
            (erro) => {
                if (erro) {
                    return res.send('Erro ao cadastrar. Verifique se o email já existe.');
                }

                res.redirect('/usuarios');
            });

    } catch (erro) {
        res.send('Erro ao cadastrar usuário.');
    }
});

// Excluir usuário
router.get('/excluir/:id', (req, res) => {
    db.query(
        'DELETE FROM usuarios WHERE id_usuario = ?',
        [req.params.id],
        (erro) => {
            if (erro) throw erro;
            res.redirect('/usuarios');
        }
    );
});

module.exports = router;