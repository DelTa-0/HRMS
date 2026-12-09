import CustomError from "../../errors";
import BaseController from "../base/controller.base";
import { IChatUserService } from "./chat.type";
import { Request, Response } from "express";

class ChatController extends BaseController {
  private chatUserService: IChatUserService;
  constructor(chatUserService: IChatUserService) {
    super();
    this.chatUserService = chatUserService;
  }
  getChatToken = async (req: Request, res: Response) => {
    try{
        const hrmsUserId=req.payload.id;
        const token=await this.chatUserService.getTinodeToken(hrmsUserId);
        res.json(token);
    }catch(error){
        console.error("Chat token error:", error);
        throw new CustomError("Failed to generate chat token",500);
    }
  };
}

export default ChatController;
