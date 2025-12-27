import express from "express";
import { enquiryInsert , enquiryGet , enquiryUpdate , enquiryDelete  } from "../../controllers/web/enquiryController.js";
let enquiryRoute = express.Router();
enquiryRoute.post('/insert', enquiryInsert);
enquiryRoute.get('/get',enquiryGet);
enquiryRoute.put('/update/:id', enquiryUpdate)
enquiryRoute.delete('/delete/:id',enquiryDelete)
export default enquiryRoute;
