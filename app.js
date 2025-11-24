const express = require('express');
const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config();

const indexRouter = require('./routes/indexRouter');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use('/', indexRouter);

app.use((req, res, next) => {
  const error = new Error('Could not find the requested page');
  error.statusCode = 404;
  next(error);
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res
    .status(err.statusCode || 500)
    .render('index', { title: 'Mini Message Board', error: err.message });
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }

  console.log(`Server running at http://localhost:${PORT}`);
});
