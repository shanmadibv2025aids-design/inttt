const { Readable } = require('node:stream')
const cloudinary = require('../config/cloudinary')

const uploadTaskImage = (file) =>
  new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'task-management/attachments',
        resource_type: 'image',
        use_filename: false,
        unique_filename: true,
        overwrite: false,
      },
      (error, result) => {
        if (error) {
          reject(error)
          return
        }

        if (!result) {
          reject(new Error('Cloudinary did not return an upload result.'))
          return
        }

        if (!result.secure_url || !result.secure_url.startsWith('https://')) {
          reject(new Error('Cloudinary returned an insecure image URL.'))
          return
        }

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          format: result.format,
          bytes: result.bytes,
          originalName: file.originalname,
        })
      },
    )

    Readable.from(file.buffer).pipe(uploadStream)
  })

module.exports = { uploadTaskImage }
