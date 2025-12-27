import mongoose, { Schema } from "mongoose";

const enquirySchema = new Schema({
    name:{
        type:String,
        required:true
    },

     email:{
        type:String,
        required:true
    },

     phone:{
        type:String,
        required:true
    },

     message:{
        type:String,
        required:true
    },
})

 let enquiryModel = mongoose.model("Enquiry",enquirySchema)

 export default enquiryModel

