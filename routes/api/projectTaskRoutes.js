import express from 'express';
import Task from '../../models/Task.js';
import { authMiddleware } from '../../utils/auth.js';
import { findOwnedProject, pick } from '../../utils/ownership.js';
// mergeParams lets this router see :projectId from the parent path
const router = express.Router({ mergeParams: true });
router.use(authMiddleware);
router.post('/', async (req, res) => {
const project = await findOwnedProject(req.params.projectId, req.user._id);
const data = pick(req.body, ['title', 'description', 'status']);
res.status(201).json(await Task.create({ ...data, project: project._id }));
});
router.get('/', async (req, res) => {
const project = await findOwnedProject(req.params.projectId, req.user._id);
res.json(await Task.find({ project: project._id }));
});
export default router;