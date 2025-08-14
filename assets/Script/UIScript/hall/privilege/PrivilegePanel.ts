// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import PrivilegePanel_Auto from "../../../AutoScripts/PrivilegePanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class PrivlegePanel extends UIWindow {


    view: PrivilegePanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        let anim = this.view.sp.getComponent(sp.Skeleton);
        anim.setAnimation(0, "enter", false);
        anim.timeScale = 2;
        anim.setCompleteListener(() => {
            anim.timeScale = 1;
            anim.setAnimation(0, "loop", true);
            this.view.content.active = true;
        })
    }

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, true);
    }


    bindBtnEvents() {
        this.view.buy.addClick(() => {
            cc.log("购买特权")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.VipMonth, { });
        }, this)
    }

    VipMonthCallback(data){
        cc.log(data)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.VipMonth, this.VipMonthCallback, this);
        // EventCenter.on(GameMessageID.CardInfo, this.CardInfoCallback, this);
    }

    // update (dt) {}
}
