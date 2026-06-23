const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('API funcionando');
});

app.get('/constelacoes', (req, res) => {

    db.query(
        'SELECT * FROM constelacoes',
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );

});
app.get('/constelacoes/:id', (req, res) => {

    db.query(
        'SELECT * FROM constelacoes WHERE id = ?',
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);
        }
    );

});

app.post('/constelacoes', (req, res) => {

    const {
        nome,
        hemisferio,
        estrelas_principais,
        melhor_epoca,
        mitologia,
        descricao
    } = req.body;

    db.query(
        `INSERT INTO constelacoes
        (nome, hemisferio, estrelas_principais,
        melhor_epoca, mitologia, descricao)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [
            nome,
            hemisferio,
            estrelas_principais,
            melhor_epoca,
            mitologia,
            descricao
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensagem: 'Constelação cadastrada',
                id: result.insertId
            });
        }
    );

});

app.put('/constelacoes/:id', (req, res) => {

    const {
        nome,
        hemisferio,
        estrelas_principais,
        melhor_epoca,
        mitologia,
        descricao
    } = req.body;

    db.query(
        `UPDATE constelacoes
         SET nome = ?,
             hemisferio = ?,
             estrelas_principais = ?,
             melhor_epoca = ?,
             mitologia = ?,
             descricao = ?
         WHERE id = ?`,
        [
            nome,
            hemisferio,
            estrelas_principais,
            melhor_epoca,
            mitologia,
            descricao,
            req.params.id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensagem: 'Constelação atualizada'
            });
        }
    );

});

app.delete('/constelacoes/:id', (req, res) => {

    db.query(
        'DELETE FROM constelacoes WHERE id = ?',
        [req.params.id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                mensagem: 'Constelação removida'
            });
        }
    );

});

app.listen(3001, () => {
    console.log('Servidor rodando na porta 3001');
});