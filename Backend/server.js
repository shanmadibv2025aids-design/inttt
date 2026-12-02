const express=require('express')
const connectDB = require('./config/db')
const helmet=require('helmet')
const app=express()
const cors=require('cors')
const errorHandler=require('./middleware/errorMiddleware')
require('dotenv').config()

connectDB()
app.use(cors())
app.use(helmet())
app.use(express.json())//accessing data from req it will            convert raw data into json format
app.use('/tasks',require('./routes/taskRoutes'))
app.use('/api',require('./routes/uploadRoutes'))

app.get('/api',(req,res)=>{
   console.log(res.getHeaders());
   res.send("Get api working")
})

app.use(errorHandler)
app.listen(3000,()=>{
    console.log('server running on 3000');
})