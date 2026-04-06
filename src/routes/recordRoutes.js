

const router = require('express').Router();
const ctrl = require('../controllers/recordController');
const auth = require('../middleware/auth');

// ROLE BASED ACCESS
router.post('/', auth(['admin']), ctrl.create);
router.get('/', auth(['admin','user']), ctrl.getAll);
router.get('/summary', auth(['admin']), ctrl.getSummary);

module.exports = router;