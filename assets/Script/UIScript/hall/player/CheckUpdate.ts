

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import UIConfig from "../../../UIConfig";

const {ccclass, property} = cc._decorator;

@ccclass
export default class CheckUpdate extends UIWindow {
    
    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_update: ButtonPlus = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
			console.log("返回")
        }, this)

        //前往更新 
        this.btn_update.addClick(async () => {
			// this.onClose();
            console.log('前往更新')
        }, this)

        
    }

    onClose() {
        this.closeSelf();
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
