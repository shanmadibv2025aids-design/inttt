const multer = require('multer')

const allowedMimeTypes = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
])

const taskAttachmentUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
  fileFilter: (req, file, callback) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      const error = new Error(
        'Only JPEG, PNG, WEBP, and GIF images are allowed.',
      )
      error.statusCode = 415
      callback(error)
      return
    }

    callback(null, true)
  },
})

module.exports = taskAttachmentUpload
