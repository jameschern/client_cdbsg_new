

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SuccessAttestation extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ButtonPlus)
    btn_finish: ButtonPlus = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        //完成 
        this.btn_finish.addClick(async () => {
            this.onClose();
        }, this)


    }

    checkParent() {
        if (!GameMgr.dataModalMgr.userInfo.parentId) {
            FormMgr.open(UIConfig.InvitationCodePanel)
        }
    }

    onClose() {
        this.closeSelf();
        this.checkParent()
    }

    initNetEvents() {
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        // EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        // EventCenter.on(GameMessageID.GetQQQUN, this.GetQQQUNCallback, this);
        // EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);
    }

    // update (dt) {}
}
