
const express = require('express');
const router = express.Router();
const conexao = require('../config/conexao');

// Mostrar os bebês
router.get('/', (req, res) => {

    conexao.query('SELECT * FROM bebes', (erro, resultados) => {

        if (erro) {
            return res.send('Erro ao buscar bebês');
        }

        res.render('bebes', { bebes: resultados });

    });

});

// Cadastrar bebê
router.post('/cadastrar', (req, res) => {

    const { nome, data_nascimento, sexo } = req.body;

    const sql = 'INSERT INTO bebes (nome, data_nascimento, sexo) VALUES (?, ?, ?)';

    conexao.query(sql, [nome, data_nascimento || null, sexo], (erro) => {

        if (erro) {
            return res.send('Erro ao cadastrar bebê');
        }

        res.redirect('/bebes');

    });

});

// Abrir página de edição
router.get('/editar/:id', (req, res) => {

    const id = req.params.id;

    conexao.query('SELECT * FROM bebes WHERE id_bebe = ?', [id], (erro, resultados) => {

        if (erro || resultados.length === 0) {
            return res.send('Bebê não encontrado');
        }

        res.render('editar-bebe', { bebe: resultados[0] });

    });

});

// Salvar edição
router.post('/editar/:id', (req, res) => {

    const id = req.params.id;
    const { nome, data_nascimento, sexo } = req.body;

    const sql = 'UPDATE bebes SET nome = ?, data_nascimento = ?, sexo = ? WHERE id_bebe = ?';

    conexao.query(sql, [nome, data_nascimento || null, sexo, id], (erro) => {

        if (erro) {
            return res.send('Erro ao editar bebê');
        }

        res.redirect('/bebes');

    });

});

// Excluir bebê
router.post('/excluir/:id', (req, res) => {

    const id = req.params.id;

    conexao.query('DELETE FROM bebes WHERE id_bebe = ?', [id], (erro) => {

        if (erro) {
            return res.send('Erro ao excluir bebê');
        }

        res.redirect('/bebes');

    });

});

module.exports = router;
