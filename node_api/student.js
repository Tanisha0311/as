// create end points for students 1 student detail 2 student university 3 student branch

const express = require('express');
const app = express();
const port = 3000;

// Student details
app.get('/students/:id', (req, res) => {
  const studentId = req.params.id;

  res.send({
    id: studentId,
    name: "Angie",
    age: 21
  });
});

// Student university
app.get('/students/:id/university', (req, res) => {
  const studentId = req.params.id;

  res.send({
    studentId: studentId,
    university: "ABC University"
  });
});

// Student branch
app.get('/students/:id/branch', (req, res) => {
  const studentId = req.params.id;

  res.send({
    studentId: studentId,
    branch: "Computer Engineering"
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});


// create end point using ports which will aceepts student's first name and last name and sends welcome message