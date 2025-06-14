import { clerkClient } from '@clerk/express';
import Course from '../models/Course.js';
import { v2 as cloudinary } from 'cloudinary';
import { Purchase } from '../models/Purchase.js';
import User from '../models/User.js'

//Update role to educator
export const updateRoleToEducator = async (req, res) => {
  try {
    const { userId } = await req.auth(); // Clerk recommends this

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: {
        role: 'educator',
      },
    });

    return res.json({ success: true, message: "You can publish a course now" });

  } catch (error) {
    console.error("Update error:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Add a new course
export const addCourse = async (req, res) => {
  try {
    const { courseData } = req.body;
    const file = req.file;

    if (!courseData || !file) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const parsedCourse = JSON.parse(courseData);

    const { userId } = await req.auth();
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    // Upload course thumbnail to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(file.path, {
      folder: 'course_thumbnails'
    });

    // Create new Course document
    const newCourse = new Course({
      courseTitle: parsedCourse.courseTitle,
      courseDescription: parsedCourse.courseDescription,
      courseThumbnail: uploadResult.secure_url,
      coursePrice: parsedCourse.coursePrice,
      discount: parsedCourse.discount,
      courseContent: parsedCourse.courseContent,
      educator: userId,
    });

    await newCourse.save();

    res.status(200).json({
      success: true,
      message: "Course added successfully",
      course: newCourse
    });

  } catch (error) {
    console.error("Error adding course:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

//get educator courses
export const getEducatorCourses = async (req, res)=>{
  try {
    const educator=req.auth.userId 
    const courses =await Course.find({educator})
      res.json({success:true, courses})
    
  } catch (error) {
     res.json({ success: false, message: error.message });
  }
}

//Edu Dash datas
export const educatorDashboardData = async (req, res)=>{
    try {
      const educator=req.auth.userId
      const courses =await Course.find({educator});
      const totalCourses = courses.length;
      
      
      const courseIds = courses.map(course => course._id);
      //cal total earn
      const purchases = await Purchase.find({
        courseId : {$in: courseIds},
        status: 'completed'
      });
      const totalEarnings = purchases.reduce((sum, purchase )=> sum + purchase.amount, 0);



      //collec tid
      const enrolledStudentsData = [];
      for(const course of courses){
        const students =await User.find({
          _id: {$in: course.enrolledStudents}
        }, 'name imageUrl')

        students.forEach(student => {
          enrolledStudentsData.push({
            courseTitle: course.courseTitle,
            student
          });
        });
      }
res.json({success: true, dashboardData: {
  totalEarnings, enrolledStudentsData, totalCourses
}})

    } catch (error) {
       res.json({ success: false, message: error.message });
    }
}


export const getEnrolledStudentsData = async (req, res)=>{
    try {
      const educator=req.auth.userId
      const courses =await Course.find({educator});
      const courseIds = courses.map(course => course._id);

      const purchases = await Purchase.find({
        courseId: {$in: courseIds},
        status: 'completed'
      }).populate('userId', 'name imageUrl').populate('courseId', 'courseTitle')

      const enrolledStudents = purchases.map(purchase => ({
        student: purchase.userId,
        courseTitle: purchase.courseId.courseTitle,
        purchaseDate: purchase.createdAt
      }));

      res.json({success: true, enrolledStudents})

    } catch (error) {
      res.json({ success: false, message: error.message });
    }
}