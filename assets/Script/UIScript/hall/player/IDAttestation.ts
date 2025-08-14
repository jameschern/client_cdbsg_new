

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";

const {ccclass, property} = cc._decorator;

@ccclass
export default class IDAttestation extends UIWindow {
    
    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ButtonPlus)
    btn_attestation: ButtonPlus = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
			console.log("返回")
        }, this)

        //立即认证 
        this.btn_attestation.addClick(async () => {
			await FormMgr.open(UIConfig.NameAttestation)
        }, this)

        
    }

    onClose() {
        this.closeSelf();
    }


    initNetEvents() {
        
    }

    // update (dt) {}
}
