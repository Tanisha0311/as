const express = require('express');
const app = express();
const port = 3000;

//middleware function to log time of request which is specific to this router
const timeLog = (req, res, next) => {
  console.log('Time:', Date.now());
  next();
}
router.use(timeLog);

//define the home page route
app.get('/', (req, res) => {
  res.send('Birds home page');
});

//define the about route
app.get('/about', (req, res) => {
  res.send('About birds');
});

module.exports = app;