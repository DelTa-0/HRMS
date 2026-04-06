import Attendence from "../attendence/attendence.model";
import User from "../users/user.model";
import LeaveDetailsController from "./leave.controller";
import LeaveDetails from "./leave.model";
import LeaveDetailService from "./leave.service";

const leaveService=new LeaveDetailService(LeaveDetails,Attendence,User);
const leaveController=new LeaveDetailsController(leaveService);

export {
    leaveController,
    leaveService
}