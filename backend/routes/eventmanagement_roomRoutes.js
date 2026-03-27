const express = require('express');
const router = express.Router();
const roomController = require('../controllers/eventmanagement_roomController');

router.get('/', roomController.getRooms);

module.exports = router;
