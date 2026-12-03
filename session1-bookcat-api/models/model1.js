// const sql = require('mssql');
// const db = require("./dbConfig")

// async function GetAll(req,res){
//     let connection;
//     try {
//         connection = await sql.connect(db);
//         const result = await connection.request().query('DBDM QUERY HERE');
//         // res.status(200).json({error:'error'})
//         res.status(200).json(result.recordset[0])
//     } catch(err){return res.status(500).json({error:err})}
// }