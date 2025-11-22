const { Router } = require('express');

const router = Router();

const title = 'Mini Message Board';
const messages = [];

router.get('/', (req, res) => {
  res.render('index', { title, messages });
});

module.exports = router;
