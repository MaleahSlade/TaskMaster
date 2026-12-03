import express from 'express';
import userRoutes from './userRoutes.js';
import projectRoutes from './projectRoutes.js';
router.use('/projects', projectRoutes);

const router = express.Router();

router.use('/users', userRoutes);

export default router;
