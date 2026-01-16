// console.log('Hello');
// const myfun = (a,b) => a + b;
// console.log(myfun(2,3));


const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {res.send('Hello World!');});
app.get('/name', (req, res) => {res.send('Welcome Angie!!!!!');});


// create end points /student which will print student information.
// create end points /uni which will print rku.
// create end points which will accept your first name and last name and display your full name.

app.get('/student', (req, res) => {res.json({"name" : "raj","age" : "21"});});
app.get('/uni', (req, res) => {res.send('RKU');});
app.get('/fullname', (req, res) => {res.send('Full Name: Tanisha Rathod');});
app.get('/myname/:fname/:lname', (req, res) => {
    var fname = req.params.fname;
    var lname = req.params.lname;
    res.send('Full Name: ' + fname + ' ' + lname);
});


// create end point to take two inputs and perform all the arithmetic operations.

app.get('/arithmetic/:num1/:num2', (req, res) => {
    let num1 = parseFloat(req.params.num1);
    let num2 = parseFloat(req.params.num2);
    let sum = num1 + num2;
    let diff = num1 - num2;
    let prod = num1 * num2;
    let quot = num1 / num2;
    res.json({"sum": sum, "difference": diff, "product": prod, "quotient": quot});
});


app.listen(port, () => {console.log(`Example app listening on port ${port}`);});
