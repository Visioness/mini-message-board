const db = require('../db/queries');

const title = 'Mini Message Board';

async function getAllMessages(req, res) {
  const messages = await db.getAllMessages();
  res.render('index', { title, messages });
}

async function getMessage(req, res) {
  const { messageId } = req.params;
  const message = await db.getMessage(messageId);

  if (!message) {
    throw new Error('Could not find the message with given id.');
  }

  res.render('message', { title, message });
}

async function renderMessageForm(req, res) {
  res.render('form', { title, formTitle: 'Message Form' });
}

async function createMessage(req, res) {
  const { message, author } = req.body;

  if (!message || message.trim().length === 0) {
    throw new Error('Message can not be empty!');
  }

  if (!author || author.trim().length === 0) {
    throw new Error('Message must have an author!');
  }

  await db.createMessage(message, author);
  res.redirect('/');
}

module.exports = {
  getAllMessages,
  getMessage,
  renderMessageForm,
  createMessage,
};
