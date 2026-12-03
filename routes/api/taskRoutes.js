import express from 'express';
import Task from '../../models/Task.js';
import { authMiddleware } from '../../utils/auth.js';
import { findOwnedProject, pick } from '../../utils/ownership.js';
const router = express.Router();
router.use(authMiddleware);
// Task -> parent Project -> is it yours?
const findOwnedTask = async (taskId, userId) => {
const task = await Task.findById(taskId);
if (!task) throw Object.assign(new Error('Task not found.'), { status: 404 });
await findOwnedProject(task.project, userId);
return task;
};
router.put('/:taskId', async (req, res) => {
const task = await findOwnedTask(req.params.taskId, req.user._id);
task.set(pick(req.body, ['title', 'description', 'status']));
res.json(await task.save());
});
router.delete('/:taskId', async (req, res) => {
const task = await findOwnedTask(req.params.taskId, req.user._id);
await task.deleteOne();
res.json({ message: 'Task deleted.' });
});
export default router;