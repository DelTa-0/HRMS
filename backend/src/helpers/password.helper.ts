import bcrypt from 'bcrypt'
import { IPasswordHelper } from './helper.types';
class PasswordHelper implements IPasswordHelper{
    async bcryptEncryption(password:string):Promise<string>{
    const salt:string = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password,salt);
    return hash;
  }

   async bcryptCompare(password:string,hashedPassword: string):Promise<boolean>{
    const check = await bcrypt.compare(password,hashedPassword);
    return check;
  }
}

export default PasswordHelper

