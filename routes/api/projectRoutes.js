import Task from '../../models/Task.js';
import express from 'express';
import Project from '../../models/Project.js';
import { authMiddleware } from '../../utils/auth.js';
import { findOwnedProject, pick } from '../../utils/ownership.js';
const router = express.Router();
router.use(authMiddleware); // no token, no entry
const FIELDS = ['name', 'description'];
router.post('/', async (req, res) => {
// the owner comes from the token, never the body
const project = await Project.create({ ...pick(req.body, FIELDS), user: req.user._id });
res.status(201).json(project);
});
router.get('/', async (req, res) => {
res.json(await Project.find({ user: req.user._id }));
});
router.get('/:id', async (req, res) => {
res.json(await findOwnedProject(req.params.id, req.user._id));
});
router.put('/:id', async (req, res) => {
const project = await findOwnedProject(req.params.id, req.user._id);
project.set(pick(req.body, FIELDS));
res.json(await project.save());
});
router.delete('/:id', async (req, res) => {
const project = await findOwnedProject(req.params.id, req.user._id);

await Task.deleteMany({ project: project._id });await project.deleteOne();
res.json({ message: 'Project deleted.' });
});
export default router;