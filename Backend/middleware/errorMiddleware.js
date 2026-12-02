const errorHandler=(err,req,res,next)=>{
    console.log(err.stack);
    const statusCode = err.code === 'LIMIT_FILE_SIZE'
      ? 413
      : err.name === 'MulterError'
        ? 400
        : err.statusCode || 500
    res.status(statusCode).json({
        message:err.message||"Internal server error"
    })
}
module.exports=errorHandler