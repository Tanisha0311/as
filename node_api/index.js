const express = require('express');
const app = express();
const birds = require('birds');
const port = 3000;
app.use('/b', birds);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/', (req, res) => {
  res.send('POST request to the / endpoint');
});

app.get('/food', (req, res) => {
  res.send('Here is your food!');
});

app.get('/foods', (req, res) => {
  res.send('Here are your foods!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});



