// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import PrivacyPolicyPanel_Auto from "../../../AutoScripts/PrivacyPolicyPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";

const { ccclass, property } = cc._decorator;

@ccclass
export default class PrivacyPolicyPanel extends UIWindow {
    view: PrivacyPolicyPanel_Auto;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {

    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHigh, false);
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    // update (dt) {}
}
