const { Router } = require('express');

const router = Router();

const title = 'Mini Message Board';
const messages = [
  {
    id: 1,
    text: 'Hi there!',
    author: 'Amando',
    added: new Date(),
  },
  {
    id: 2,
    text: 'Hello World!',
    author: 'Charles',
    added: new Date(),
  },
];

router.get('/', (req, res) => {
  res.render('index', { title, messages });
});

router.get('/message/:messageId', (req, res) => {
  const { messageId } = req.params;

  const message = messages.find((each) => each.id === Number(messageId));

  if (!message) {
    throw new Error('Could not find the message with given id.');
  }

  res.render('message', { title, message });
});

router.get('/new', (req, res) => {
  res.render('form', { title, formTitle: 'Message Form' });
});

router.post('/new', (req, res) => {
  const { message, author } = req.body;

  if (!message || message.trim().length === 0) {
    throw new Error('Message can not be empty!');
  }

  if (!author || author.trim().length === 0) {
    throw new Error('Message must have an author!');
  }

  messages.push({
    id: messages[messages.length - 1].id + 1,
    text: message,
    author: author,
    added: new Date(),
  });

  res.redirect('/');
});

module.exports = router;
