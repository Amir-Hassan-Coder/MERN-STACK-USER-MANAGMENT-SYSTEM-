import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import enquiryRoute from './App/routes/web/enquiryRoutes.js'
dotenv.config()
const app = express();
app.use(cors())
app.use(express.json());

app.use('/api/website/enquiry',enquiryRoute)
mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Database are connected ✔️  😎");
    app.listen(process.env.PORT,()=>{
    console.log("Our server is running on this port " , process.env.PORT);
    
})
    
}).catch((error)=>{
    console.log("Database connection error " , error);
    
})



