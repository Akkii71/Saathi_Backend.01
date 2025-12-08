const express = require('express');
const router = express.Router();
const controller = require('../controllers/communityController');
const auth = require('../middleware/authMiddleware');

router.get('/', auth, controller.getPosts);
router.post('/', auth, controller.createPost);
router.put('/:id', auth, controller.updatePost);
router.delete('/:id', auth, controller.deletePost);

module.exports = router;
