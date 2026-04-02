const express = require('express');
const { Pool } = require('pg');

const app = express();
const pool = new Pool({
  host: 'localhost',
  database: 'postgres',
  user: 'postgres',
  password: 'postgres',
  port: 5432,
});

app.get('/', async (req, res) => {
  const result = await pool.query("SELECT 'Hello World' AS message");
  const message = result.rows[0].message;
  res.send(`<!DOCTYPE html>
<html>
<head><title>Hello World</title></head>
<body>
  <h1 id="msg"></h1>
  <script>
    document.getElementById('msg').textContent = ${JSON.stringify(message)};
  </script>
</body>
</html>`);
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
