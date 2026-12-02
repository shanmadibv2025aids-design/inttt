const express=require('express')
const router=express.Router()
const {createTask,getTasks,getTaskById,updateTask,deleteTask}=require('../controllers/taskControllers')
const {uploadTaskAttachment}=require('../controllers/taskAttachmentController')
const taskAttachmentUpload=require('../middleware/taskAttachmentUpload')
const validateImageSignature=require('../middleware/validateImageSignature')

router.post('/create',createTask)
router.get('/getTask',getTasks)
router.get('/getTask/:id',getTaskById)
router.put('/update/:id',updateTask)
router.delete('/delete/:id',deleteTask)
router.post('/:id/attachments',taskAttachmentUpload.single('file'),validateImageSignature,uploadTaskAttachment)

module.exports=router