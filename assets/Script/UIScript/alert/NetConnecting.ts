import { ModalType } from "../../Common/Struct";
import { UIWindow } from "../../Common/UIForm";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NetConnecting extends UIWindow {


    start () {

    }
    onInit(){
        this.modalType = new ModalType();  
    }

    public async showEffect() {}
    public async hideEffect() {}

}
