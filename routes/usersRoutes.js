import express from 'express';
import {
  getUsers,
  postUsers,
  getUserById,
  putUserById,
  deleteUserById,
} from '../controllers/usersController.js';

import { basicAuth } from '../middlewares/auth.js';
import { validateUserInput } from '../middlewares/validateUser.js';

const router = express.Router();

router.get('/', basicAuth, getUsers);
router.post('/', basicAuth, validateUserInput, postUsers);

router.get('/:userId', basicAuth, getUserById);
router.put('/:userId', basicAuth, validateUserInput, putUserById);
router.delete('/:userId', basicAuth, deleteUserById);

export default router;