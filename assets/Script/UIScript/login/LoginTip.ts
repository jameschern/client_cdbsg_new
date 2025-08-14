import LoginTip_Auto from "../../AutoScripts/LoginTip_Auto";
import { ModalType } from "../../Common/Struct";
import { UIWindow } from "../../Common/UIForm";
import FormMgr from "../../Manager/FormMgr";
import { NativeMgr } from "../../Manager/NativeMgr";
import UIManager from "../../Manager/UIManager";
import UIConfig from "../../UIConfig";
import Login from "./Login";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LoginTip extends UIWindow {

    view: LoginTip_Auto;

    public onInit(params: any): void {
        this.modalType = new ModalType();
    }

    start() {
        this.view.BtnClose.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.BtnXieYi.addClick(() => {
            FormMgr.open(UIConfig.UserArgeementPanel);
        }, this);

        this.view.BtnZhengCe.addClick(() => {
            FormMgr.open(UIConfig.PrivacyPolicyPanel);
        }, this);

        this.view.BtnSure.addClick(() => {
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                // NativeMgr.callNativeClass("AppActivity", "initSDKS");
            }
            this.closeSelf();
            // FormMgr.open(UIConfig.UserArgeementPanel);
        }, this);
    }

}
