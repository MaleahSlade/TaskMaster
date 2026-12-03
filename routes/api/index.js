import express from 'express';
import userRoutes from './userRoutes.js';
import projectRoutes from './projectRoutes.js';
import projectTaskRoutes from './projectTaskRoutes.js';
import taskRoutes from './taskRoutes.js';

const router = express.Router();

router.use('/users', userRoutes);
router.use('/projects', projectRoutes);
router.use('/projects/:projectId/tasks', projectTaskRoutes);
router.use('/tasks', taskRoutes);

export default router;
