import ChatController from "./chat.controller";
import ChatUser from "./chat.model";
import ChatService from "./chat.service";

const chatUserService=new ChatService(ChatUser);
const chatUserController=new ChatController(chatUserService);

export {
    chatUserService,
    chatUserController
}