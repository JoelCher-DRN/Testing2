//type in terminal: npm install express
//npm install mssql
//Open package.json. Under dependencies you should now see both express and mssql.

const express = require('express');
const sql = require('mssql');
const app = express();
const dbConfig = require('./dbConfig');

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

app.get('/books', async (req, res) => {
  let connection;
  try {
 connection = await sql.connect(dbConfig);}catch(err1){console.error(err1);res.status(500).json({error:err1})}
 try{
 console.log("Connection: "+connection.status);
    const result = await connection.request().query(
      'SELECT ISBN, Title, YearPublish, PublisherID, BookCat FROM Book'
    );
    res.status(200).json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.status });
  } finally {
    if (connection) await connection.close();
  }
});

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