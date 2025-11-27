const { Router } = require('express');
const {
  getAllMessages,
  getMessage,
  renderMessageForm,
  createMessage,
} = require('../controllers/messagesController');

const router = Router();

router.get('/', getAllMessages);
router.get('/message/:messageId', getMessage);
router.get('/new', renderMessageForm);
router.post('/new', createMessage);

module.exports = router;
