import Project from '../models/Project.js';
const fail = (status, message) => Object.assign(new Error(message), { status });
// Find a project AND prove the logged-in user owns it
export const findOwnedProject = async (projectId, userId) => {
const project = await Project.findById(projectId);
if (!project) throw fail(404, 'Project not found.');
if (project.user.toString() !== userId) throw fail(403, 'Not authorized.');
return project;
};
// Keep only the fields a client is allowed to change
export const pick = (body = {}, fields) =>
Object.fromEntries(fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

