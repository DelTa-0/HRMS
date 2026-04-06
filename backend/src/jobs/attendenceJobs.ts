import Attendence from "../modules/attendence/attendence.model";
import { EAttendence, EPresent, IAttendence } from "../modules/attendence/attendence.type";
import User from "../modules/users/user.model";
import { IUser } from "../modules/users/user.type";

async function autoAttendence() {
    const users = await User.findAll({
  include: [
    {
      model: Attendence,
      required: false,
      where: {
        attendence_date: new Date()
      }
    }
  ]
});
    await Promise.all(users.map(checkAttendence));
    }

async function  checkAttendence(data:IUser) {
    await Attendence.create(
  {
    attendence_date:new Date(),
    presence: EAttendence.ABSENT,
    presence_type:EPresent.LEAVE,
    description:"Attendence not done",
    userId: data.id
  }
);
}


export default autoAttendence
