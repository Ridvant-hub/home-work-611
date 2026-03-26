import express from 'express';
import { getRoot } from '../controllers/rootController.js';
import { logRequests } from '../middlewares/logger.js';

const router = express.Router();

router.get('/', logRequests, getRoot);

export default router;