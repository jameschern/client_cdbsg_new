// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import UserArgeementPanel_Auto from "../../../AutoScripts/UserArgeementPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";

const { ccclass, property } = cc._decorator;

@ccclass
export default class UserArgeementPanel extends UIWindow {

    view: UserArgeementPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        
        this.modalType = new ModalType(ModalOpacity.OpacityHigh, false);
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }




    // update (dt) {}
}
