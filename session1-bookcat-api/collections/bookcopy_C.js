//".." navigates out of the current folder, "." navigates in current folder.
// const model = require('../models/name')

async function greet (req,res){
    res.send("Hi");
    return "Haih"
}

//Functions and variables go into the array.
module.exports={greet};