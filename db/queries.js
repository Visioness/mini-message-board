const pool = require('./pool');

async function getAllMessages() {
  const { rows } = await pool.query('SELECT * FROM messages');
  return rows;
}

async function getMessage(messageId) {
  const { rows } = await pool.query('SELECT * FROM messages WHERE id = $1', [
    messageId,
  ]);
  return rows[0];
}

async function createMessage(message, author, added) {
  await pool.query(
    'INSERT INTO messages (message, author, added) VALUES ($1, $2, NOW())',
    [message, author]
  );
}

module.exports = {
  getAllMessages,
  getMessage,
  createMessage,
};
