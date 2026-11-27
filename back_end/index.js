// 1. Importamos o "tijolo" do Express que instalámos
const express = require('express');
const cors = require('cors');
const pool = require('./src/banco_dados'); // Importação do banco de dados

const app = express();
const PORTA = 2000;


// SERVIDOR \\
app.get('/', (rquisicao, resposta) => {
    resposta.send('O servidor do Bartzabel Tattoo está funcionando perfeitamente!');
});
//Tradutor de JSON para SQL
app.use(express.json());

// BANCO DE DADOS \\

// --------------------------
// ROTAS PARA CLIENTE
// --------------------------
// CREATE (POST) \\
app.post('/cliente', async (req, res) => {
    try {
        // Dados do Cliente
        const { nome, instagram, data_nascimento } = req.body;

        // Comando SQL
        // Os símbolos $1, $2, $3 protegem o banco contra ataques (SQL Injection)
        const comandoSql = 'INSERT INTO cliente (nome, instagram, data_nascimento) VALUES ($1, $2, $3) RETURNING *';
        const valores = [nome, instagram, data_nascimento];

        // Executa o comando no banco de dados usando o 'pool'
        const resultado = await pool.query(comandoSql, valores);

        res.status(201).json(resultado.rows[0]);
        
    } catch (erro) {
        console.error('Erro ao inserir cliente:', erro);
        // Em caso de erro, devolve o status 500 (Erro interno do servidor)
        res.status(500).json({ erro: 'Falha ao cadastrar o cliente.' });
    }
});

// READ (GET) \\
app.get('/cliente', async (req, res) => {
    try {
        const comandoSql = 'SELECT * FROM cliente';
        const resultado = await pool.query(comandoSql);
        
        res.status(200).json(resultado.rows);
    } catch (erro) {
        console.error('Erro ao consultar cliente:', erro);
        res.status(500).json({ erro: 'Falha ao buscar os cliente.' });
    }
});
// UPDATE (PUT) \\
app.put('/cliente/:id', async (req, res) => {
    try {
        const id = req.params.id; // Captura o ID que vem na URL
        const { nome, instagram, data_nascimento } = req.body; // Captura os novos dados enviados

        const comandoSql = 'UPDATE cliente SET nome = $1, instagram = $2, data_nascimento = $3 WHERE id = $4 RETURNING *';
        const valores = [nome, instagram, data_nascimento, id];

        const resultado = await pool.query(comandoSql, valores);

        // Se o banco não encontrou a linha para alterar, devolve o erro 404 (Não Encontrado)
        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }

        res.status(200).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao atualizar cliente:', erro);
        res.status(500).json({ erro: 'Falha ao atualizar o cliente.' });
    }
});
//DELETE\\
app.delete('/cliente/:id', async (req, res) => {
    try {
        const id = req.params.id;

        const comandoSql = 'DELETE FROM cliente WHERE id = $1';
        const valores = [id];

        const resultado = await pool.query(comandoSql, valores);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado.' });
        }

        // O status 204 significa "Ação concluída com sucesso, mas não tenho texto para devolver"
        res.status(204).send();
    } catch (erro) {
        console.error('Erro ao excluir cliente:', erro);
        res.status(500).json({ erro: 'Falha ao excluir o cliente.' });
    }
});

// --------------------------
// ROTAS PARA: TATUADOR
// --------------------------
// CREATE (POST) \\
app.post('/tatuador', async (req, res) => {
    try {
        const { nome, nome_artistico, bio, instagram } = req.body;
        
        const comandoSql = 'INSERT INTO tatuador (nome, nome_artistico, bio, instagram) VALUES ($1, $2, $3, $4) RETURNING *';
        const valores = [nome, nome_artistico, bio, instagram];
        
        const resultado = await pool.query(comandoSql, valores);
        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao inserir tatuador:', erro);
        res.status(500).json({ erro: 'Falha ao cadastrar o tatuador.' });
    }
});

// READ (GET) \\
app.get('/tatuador', async (req, res) => {
    try {
        const comandoSql = 'SELECT * FROM tatuador';
        const resultado = await pool.query(comandoSql);
        res.status(200).json(resultado.rows);
    } catch (erro) {
        console.error('Erro ao consultar tatuadores:', erro);
        res.status(500).json({ erro: 'Falha ao buscar os tatuadores.' });
    }
});

// UPDATE (PUT) \\
app.put('/tatuador/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { nome, nome_artistico, bio, instagram } = req.body;

        const comandoSql = 'UPDATE tatuador SET nome = $1, nome_artistico = $2, bio = $3, instagram = $4 WHERE id = $5 RETURNING *';
        const valores = [nome, nome_artistico, bio, instagram, id];

        const resultado = await pool.query(comandoSql, valores);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Tatuador não encontrado.' });
        }

        res.status(200).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao atualizar tatuador:', erro);
        res.status(500).json({ erro: 'Falha ao atualizar o tatuador.' });
    }
});

// DELETE \\
app.delete('/tatuador/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const comandoSql = 'DELETE FROM tatuador WHERE id = $1';
        
        const resultado = await pool.query(comandoSql, [id]);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Tatuador não encontrado.' });
        }

        res.status(204).send();
    } catch (erro) {
        console.error('Erro ao excluir tatuador:', erro);
        res.status(500).json({ erro: 'Falha ao excluir o tatuador.' });
    }
});

// --------------------------
// ROTAS PARA: TATUAGEm
// --------------------------
// CREATE (POST) \\
app.post('/tatuagem', async (req, res) => {
    try {
        const { tatuador_id, titulo } = req.body;

        const comandoSql = 'INSERT INTO tatuagem (tatuador_id, titulo) VALUES ($1, $2) RETURNING *';
        const valores = [tatuador_id, titulo];

        const resultado = await pool.query(comandoSql, valores);
        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao inserir tatuagem:', erro);
        res.status(500).json({ erro: 'Falha ao cadastrar a tatuagem.' });
    }
});

// READ (GET) \\
app.get('/tatuagem', async (req, res) => {
    try {
        const comandoSql = 'SELECT * FROM tatuagem';
        const resultado = await pool.query(comandoSql);

        res.status(200).json(resultado.rows);
    } catch (erro) {
        console.error('Erro ao consultar tatuagens:', erro);
        res.status(500).json({ erro: 'Falha ao buscar as tatuagens.' });
    }
});

// UPDATE (PUT) \\
app.put('/tatuagem/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { tatuador_id, titulo } = req.body;

        const comandoSql = 'UPDATE tatuagem SET tatuador_id = $1, titulo = $2 WHERE id = $3 RETURNING *';
        const valores = [tatuador_id, titulo, id];

        const resultado = await pool.query(comandoSql, valores);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Tatuagem não encontrada.' });
        }

        res.status(200).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao atualizar tatuagem:', erro);
        res.status(500).json({ erro: 'Falha ao atualizar a tatuagem.' });
    }
});

// DELETE \\
app.delete('/tatuagem/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const comandoSql = 'DELETE FROM tatuagem WHERE id = $1';

        const resultado = await pool.query(comandoSql, [id]);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Tatuagem não encontrada.' });
        }

        res.status(204).send();
    } catch (erro) {
        console.error('Erro ao excluir tatuagem:', erro);
        res.status(500).json({ erro: 'Falha ao excluir a tatuagem.' });
    }
});

// ROTAS PARA MIDIA
// CREATE (POST) \\
app.post('/midia', async (req, res) => {
    try {
        const { tatuagem_id, tipo, caminho_arquivo } = req.body;

        const comandoSql = 'INSERT INTO midia (tatuagem_id, tipo, caminho_arquivo) VALUES ($1, $2, $3) RETURNING *';
        const valores = [tatuagem_id, tipo, caminho_arquivo];

        const resultado = await pool.query(comandoSql, valores);
        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao inserir mídia:', erro);
        res.status(500).json({ erro: 'Falha ao cadastrar a mídia.' });
    }
});

// READ (GET) \\
app.get('/midia', async (req, res) => {
    try {
        const comandoSql = 'SELECT * FROM midia';
        const resultado = await pool.query(comandoSql);

        res.status(200).json(resultado.rows);
    } catch (erro) {
        console.error('Erro ao consultar mídias:', erro);
        res.status(500).json({ erro: 'Falha ao buscar as mídias.' });
    }
});

// UPDATE (PUT) \\
app.put('/midia/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const { tatuagem_id, tipo, caminho_arquivo } = req.body;

        const comandoSql = 'UPDATE midia SET tatuagem_id = $1, tipo = $2, caminho_arquivo = $3 WHERE id = $4 RETURNING *';
        const valores = [tatuagem_id, tipo, caminho_arquivo, id];

        const resultado = await pool.query(comandoSql, valores);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Mídia não encontrada.' });
        }

        res.status(200).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao atualizar mídia:', erro);
        res.status(500).json({ erro: 'Falha ao atualizar a mídia.' });
    }
});

// DELETE \\
app.delete('/midia/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const comandoSql = 'DELETE FROM midia WHERE id = $1';

        const resultado = await pool.query(comandoSql, [id]);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Mídia não encontrada.' });
        }

        res.status(204).send();
    } catch (erro) {
        console.error('Erro ao excluir mídia:', erro);
        res.status(500).json({ erro: 'Falha ao excluir a mídia.' });
    }
});

// --------------------------
// ROTAS PARA: SOLICITACAO
// --------------------------

// CREATE (POST) \\
app.post('/solicitacao', async (req, res) => {
    try {
        const {
            cliente_id,
            primeira_tattoo,
            regiao_tattoo,
            tamanho_cm,
            arte_referencia,
            observacao
        } = req.body;

        const comandoSql = `
            INSERT INTO solicitacao
                (cliente_id, primeira_tattoo, regiao_tattoo, tamanho_cm, arte_referencia, observacao)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *
        `;
        const valores = [
            cliente_id,
            primeira_tattoo,
            regiao_tattoo,
            tamanho_cm,
            arte_referencia,
            observacao
        ];

        const resultado = await pool.query(comandoSql, valores);
        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao inserir solicitação:', erro);
        res.status(500).json({ erro: 'Falha ao cadastrar a solicitação.' });
    }
});

// READ (GET) \\
app.get('/solicitacao', async (req, res) => {
    try {
        const comandoSql = 'SELECT * FROM solicitacao';
        const resultado = await pool.query(comandoSql);

        res.status(200).json(resultado.rows);
    } catch (erro) {
        console.error('Erro ao consultar solicitações:', erro);
        res.status(500).json({ erro: 'Falha ao buscar as solicitações.' });
    }
});

// UPDATE (PUT) \\
app.put('/solicitacao/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const {
            cliente_id,
            primeira_tattoo,
            regiao_tattoo,
            tamanho_cm,
            arte_referencia,
            observacao
        } = req.body;

        const comandoSql = `
            UPDATE solicitacao
            SET cliente_id = $1,
                primeira_tattoo = $2,
                regiao_tattoo = $3,
                tamanho_cm = $4,
                arte_referencia = $5,
                observacao = $6
            WHERE id = $7
            RETURNING *
        `;
        const valores = [
            cliente_id,
            primeira_tattoo,
            regiao_tattoo,
            tamanho_cm,
            arte_referencia,
            observacao,
            id
        ];

        const resultado = await pool.query(comandoSql, valores);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Solicitação não encontrada.' });
        }

        res.status(200).json(resultado.rows[0]);
    } catch (erro) {
        console.error('Erro ao atualizar solicitação:', erro);
        res.status(500).json({ erro: 'Falha ao atualizar a solicitação.' });
    }
});

// DELETE \\
app.delete('/solicitacao/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const comandoSql = 'DELETE FROM solicitacao WHERE id = $1';

        const resultado = await pool.query(comandoSql, [id]);

        if (resultado.rowCount === 0) {
            return res.status(404).json({ erro: 'Solicitação não encontrada.' });
        }

        res.status(204).send();
    } catch (erro) {
        console.error('Erro ao excluir solicitação:', erro);
        res.status(500).json({ erro: 'Falha ao excluir a solicitação.' });
    }
});

// Ligando servidor \\
app.listen(PORTA, () => {
    console.log(`Servidor está na porta ${PORTA}`);
});

pool.connect()
    .then(() => console.log('Ligação à base de dados estabelecida com sucesso!'))
    .catch((erro) => console.error('Erro ao ligar à base de dados:', erro.stack));