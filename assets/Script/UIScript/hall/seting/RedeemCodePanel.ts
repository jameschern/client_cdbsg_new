// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RedeemCodePanel_Auto from "../../../AutoScripts/RedeemCodePanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RedeemCodePanel extends UIWindow {

    view: RedeemCodePanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.sure.addClick(() => {
            let code = this.view.code.string;
            if (code) {

            } else {
                MoveingTips.popUp("请填写正确的兑换码")
            }
        }, this)
    }


    initNetEvents() {
        // EventCenter.on(GameMessageID.GET_BAG_INFO, this.getBagInfoCallback, this);
    }

    // update (dt) {}
}
