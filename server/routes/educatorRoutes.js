import express from 'express';
import { addCourse, educatorDashboardData, getEducatorCourses, getEnrolledStudentsData, updateRoleToEducator } from '../controllers/educatorController.js';
import { requireAuth } from '@clerk/express';
import upload from '../configs/multer.js';
import { protectEducator } from '../middlewares/authMiddleware.js';

const educatorRouter = express.Router();

// Update role route
educatorRouter.get('/update-role', requireAuth(), updateRoleToEducator);

// Add course route
educatorRouter.post(
  '/add-course',
  requireAuth(),
  upload.single('image'), // This must match Postman key
  protectEducator,
  addCourse
);

educatorRouter.get('/courses', protectEducator, getEducatorCourses)
educatorRouter.get('/dashboard', protectEducator, educatorDashboardData)
educatorRouter.get('/enrolled-students', protectEducator, getEnrolledStudentsData)

export default educatorRouter;




