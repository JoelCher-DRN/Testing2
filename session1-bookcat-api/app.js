//type in terminal: npm install express
//npm install mssql
//Open package.json. Under dependencies you should now see both express and mssql.

const express = require('express');
const sql = require('mssql');
const app = express();

const cont = require('./collections/bookcopy_C');
// const mod = require('./models');


app.get('/', (req, res) => {
res.send('Welcome to the Book Category API');
});

app.get('/categories', (req, res) => {
res.json([
{ id: 1, name: 'Fiction' },
{ id: 2, name: 'Non-Fiction' },
{ id: 3, name: 'Biography' }
]);
})
app.get('/about',(req,res)=>{
    res.send('aaaa');
})
app.get('/db_test', async (req, res) => {
  try {

    // const pool = await sql.connect({
    //   server: 'localhost',
    //   port: 1433,
    //   database: 'NPBookstore',
    //   user: 'QWERTY',
    //   password: 'DatRandomNoob',
    //   options: { trustServerCertificate: true },
    // });

    const result = await pool.request()
      .query('SELECT COUNT(*) AS Total FROM Author');
    await pool.close();
    res.json({ connected: true, authors: result.recordset[0].Total });
  } catch (err) {
    res.status(500).json({ connected: false, error: err.message });
  }
})

app.get('/books/:isbn', async (req, res) => {
  let connection;
  try {
    connection = await sql.connect(dbConfig);
    const request = connection.request();
    request.input('isbn', sql.Char(10), req.params.isbn);
    const result = await request.query(
      'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book WHERE ISBN = @isbn'
    );
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Not found' });
    }
    res.status(200).json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  } finally {
    if (connection) await connection.close();
  }
});

app.get('/hi',cont.greet);
// type node app.js in terminal before using browser after implementing changes.
app.listen(3000, () => {
console.log('Listening on port 3000');
})  