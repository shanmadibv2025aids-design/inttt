const mongoose = require('mongoose')
const cloudinary = require('../config/cloudinary')
const Task = require('../models/Task')
const { uploadTaskImage } = require('../services/cloudinaryService')

const uploadTaskAttachment = async (req, res, next) => {
  let uploadedImage

  try {
    const { id } = req.params

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID.',
      })
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select an image to upload.',
      })
    }

    const task = await Task.findById(id)
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found.',
      })
    }

    uploadedImage = await uploadTaskImage(req.file)

    task.attachments.push({
      ...uploadedImage,
      uploadedAt: new Date(),
    })
    await task.save()

    return res.status(201).json({
      success: true,
      message: 'Task attachment uploaded successfully.',
      data: {
        taskId: task._id,
        attachment: task.attachments[task.attachments.length - 1],
      },
    })
  } catch (error) {
    if (uploadedImage) {
      try {
        await cloudinary.uploader.destroy(uploadedImage.publicId, {
          resource_type: 'image',
        })
      } catch (cleanupError) {
        console.error('Cloudinary cleanup failed:', cleanupError)
      }
    }

    return next(error)
  }
}

module.exports = { uploadTaskAttachment }
