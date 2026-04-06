const router = require('express').Router();
const ctrl = require('../controllers/recordController');

router.post('/', ctrl.create);
router.get('/', ctrl.getAll);

module.exports = router;