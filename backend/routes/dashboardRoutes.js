import express from 'express';
import {
  getMetrics,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getActivityLogs,
} from '../controllers/dashboardController.js';

const router = express.Router();

router.get('/metrics', getMetrics);
router.get('/logs', getActivityLogs);

router.route('/projects')
  .get(getProjects)
  .post(createProject);

router.route('/projects/:id')
  .put(updateProject)
  .delete(deleteProject);

export default router;
