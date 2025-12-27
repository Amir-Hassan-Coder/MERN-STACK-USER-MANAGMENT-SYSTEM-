import enquiryModel from '../../models/enquriy.model.js'

 export let enquiryInsert = async(req,res)=>{
   
try {
    const {name,email,phone,message} = req.body

    const alreadyUser = await enquiryModel.findOne({email});

    if (alreadyUser) {
        return res.status(409).json({
        success: false,
        message: "You are already registered. You cannot register again with the same email."
        });
    }
    console.log("all req body data " , req.body)
    const user = new enquiryModel ({
        name,
        email,
        phone,
        message
    })

    // save user in db 
    await user.save();

    res.status(200).json({
      success: true,
      newuser:user,
      message: "User registered successfully"
    })
} catch (error) {
    console.log("Data Insert nahi howa hai");
    res.status(500).json({
        success:false,
        message:"Internal server problem or insert api problem may b"
    })
}


}

export let  enquiryGet = async(req,res)=>{
 try {
 const enquiry = await enquiryModel.find();
  res.send({status:1 , enquiry:enquiry});
 } catch (error) {
    res.send({status:500, message:"internal server error cant fetch data"})
 }
}

export let  enquiryUpdate = async(req,res)=>{
 try {
    let id = req.params.id;
    let updateData = req.body;

    const result = await enquiryModel.findByIdAndUpdate(id,updateData,{new:true});

    if (!result) {
        return res.status(404).json({status:0,message:"REcorde Not Found"})
    }

    res.json({status:1 ,  message:"Record updated successfully" , data:result})
 } catch (error) {
    res.status({status:0 , message:"updated failed " , error})
 }
}




export let enquiryDelete = async(req,res)=>{
    try {
        let id = req.params.id;
        const result = await enquiryModel.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).json({status:0, message:"Record not found"});
        }

        res.json({status:1,message: "Record deleted successfully"});




    } catch (error) {
          res.json({ status: 0, message: "Delete failed", error });
    }
}