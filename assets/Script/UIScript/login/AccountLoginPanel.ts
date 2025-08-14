import AccountLoginPanel_Auto from "../../AutoScripts/AccountLoginPanel_Auto";
import { ModalType } from "../../Common/Struct";
import { UIWindow } from "../../Common/UIForm";
import FormMgr from "../../Manager/FormMgr";
import UIConfig from "../../UIConfig";
import MoveingTips from "../alert/MoveingTips";
import Login from "./Login";

const {ccclass, property} = cc._decorator;

@ccclass
export default class AccountLoginPanel extends UIWindow {
    view:AccountLoginPanel_Auto;

    start () {
        this.view.CloseBtn.addClick(()=>{
            this.closeSelf();
        },this)

        this.view.SureBtn.addClick(()=>{
            this.login();
        },this)
    }

    onInit(){
        this.modalType = new ModalType();  
    }

    login(){
        if (this.view.EDID.string.length <= 0) {
            MoveingTips.popUp("请填写正确的账号");
            return;
        }
        if (this.view.EDPW.string.length <= 0) {
            MoveingTips.popUp("请填写正确的密码");
            return;
        }
        Login.wechatCall(this.view.EDID.string, this.view.EDPW.string, "", "");
        this.closeSelf();
    }

    /** 关闭效果 */
    public async hideEffect() {
        
    }

}
