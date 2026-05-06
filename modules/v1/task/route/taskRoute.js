import express from 'express';
import taskController from '../controller/taskController.js';

const router = express.Router();

// All task routes require authentication (token validated by headerValidator middleware)
router.post('/create', taskController.create);
router.get('/list', taskController.list);
router.put('/update/:id', taskController.update);
router.patch('/toggle/:id', taskController.toggleComplete);
router.delete('/delete/:id', taskController.delete);

export default router;
