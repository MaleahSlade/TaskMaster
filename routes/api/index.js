import express from 'express';
import userRoutes from './userRoutes.js';
import projectRoutes from './projectRoutes.js';
router.use('/projects', projectRoutes);
import projectTaskRoutes from './projectTaskRoutes.js';
router.use('/projects/:projectId/tasks', projectTaskRoutes);
import taskRoutes from './taskRoutes.js';
router.use('/tasks', taskRoutes);

const router = express.Router();

router.use('/users', userRoutes);

export default router;
