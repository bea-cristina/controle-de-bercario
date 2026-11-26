
const express = require('express');
const router = express.Router();
const conexao = require('../config/conexao');

// Página de registros
router.get('/', (req, res) => {

    const sql = `
        SELECT registros_diarios.*,
        bebes.nome AS nome_bebe,
        funcionarios.nome AS nome_funcionario,
        salas.nome_sala
        FROM registros_diarios
        INNER JOIN bebes
        ON registros_diarios.id_bebe = bebes.id_bebe
        INNER JOIN funcionarios
        ON registros_diarios.id_funcionario =
        funcionarios.id_funcionario
        LEFT JOIN salas
        ON registros_diarios.id_sala = salas.id_sala
    `;

    db.query(sql, (erro, registros) => {
        if (erro) throw erro;

        db.query('SELECT * FROM bebes', (erro, bebes) => {
            if (erro) throw erro;

            db.query('SELECT * FROM funcionarios',
                (erro, funcionarios) => {
                    if (erro) throw erro;

                    db.query('SELECT * FROM salas',
                        (erro, salas) => {
                            if (erro) throw erro;

                            res.render('registros', {
                                registros,
                                bebes,
                                funcionarios,
                                salas
                            });
                        });
                });
        });
    });
});

// Cadastrar registro
router.post('/cadastrar', (req, res) => {
    const {
        id_bebe,
        id_funcionario,
        id_sala,
        data,
        alimentacao,
        sono,
        observacoes
    } = req.body;

    const sql = `
        INSERT INTO registros_diarios
        (id_bebe, id_funcionario, id_sala, data,
        alimentacao, sono, observacoes)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        id_bebe,
        id_funcionario,
        id_sala || null,
        data,
        alimentacao,
        sono,
        observacoes
    ], (erro) => {
        if (erro) throw erro;
        res.redirect('/registros');
    });
});

// Excluir registro
router.get('/excluir/:id', (req, res) => {
    db.query(
        'DELETE FROM registros_diarios WHERE id_registro = ?',
        [req.params.id],
        (erro) => {
            if (erro) throw erro;
            res.redirect('/registros');
        }
    );
});

module.exports = router;