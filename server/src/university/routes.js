const { Router } = require("express");
const controller = require("./controller");
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, uniqueSuffix + '-' + file.originalname)
  }
});

const router = Router();

router.post("/", controller.authentication);
router.post('/studentInformation', controller.studentInformation);
router.get('/registration', controller.registration);
router.get('/studentCourse/:id', controller.studentCourse);
router.get('/getDoctorSubDepartment/:sub_department_id', controller.getDoctorSubDepartment);
router.get('/getCourseSubDepartment/:sub_department_id', controller.getCourseSubDepartment);
router.get('/doctor/:doctor_id', controller.getDoctorInformation)
router.get('/course/:course_id', controller.getMaterilaFiles);
router.get('/certificates/:doctor_id', controller.getDoctorCertificates);
router.get('/otherdoctor/:sub_department_id/:doctor_id', controller.otherdoctor);

router.get('/departments', controller.departments);
router.get('/sub_department/:department_id', controller.sub_department);
router.get('/materials/:sub_department_id', controller.materials)

router.get('/doctorMaterials/:doctor_id', controller.doctorMaterials)
router.post('/addfile', upload.single('chapterFile'), controller.addfile)
router.get('/homework/:doctor_id', controller.homework)
router.post('/addHomework', controller.addHomework)
router.get('/getAllHomework', controller.getAllHomework)

router.get('/getMessage/:id', controller.getMessage)
router.post('/addMessage', controller.addMessage)
router.get("/getStudents", controller.getStudent)

router.get('/distinctDoctors/:student_id', controller.distinctDoctors)
router.get('/getMessage2/:doctor_id', controller.getMessage2)

module.exports = router;