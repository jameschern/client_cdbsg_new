// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import CancelAccountPanel_Auto from "../../../AutoScripts/CancelAccountPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CancelAccountPanel extends UIWindow {

    view: CancelAccountPanel_Auto;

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
            if (code == "注销账号") {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.CancelAccount, {});
            } else {
                MoveingTips.popUp("请输入注销账号");
            }

        }, this)
    }

    CancelAccountCallback(){
        GameMgr.dataModalMgr.socketMar.backToLogin(true);
        // NativeMgr.logOutWx();
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.CancelAccount, this.CancelAccountCallback, this);
    }


    // update (dt) {}
}
