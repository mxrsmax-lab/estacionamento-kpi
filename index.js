const express = require('express');
const { Pool } = require('pg');

const app = express();

// conexão com banco (Docker)
const pool = new Pool({
  user: 'admin',
  host: 'postgres',
  database: 'estacionamento',
  password: 'admin',
  port: 5432,
});

app.get('/', (req, res) => {
  res.send('Servidor funcionando 🚀');
});

// KPI REAL (do banco)
app.get('/kpi/ticket-medio', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT SUM(valor) / COUNT(*) AS ticket_medio FROM movimentacoes
    `);
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
