

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";

const {ccclass, property} = cc._decorator;

@ccclass
export default class NameAttestation extends UIWindow {
    
    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(cc.EditBox)
    player_name: cc.EditBox = null;

    @property(cc.EditBox)
    player_id: cc.EditBox = null;

    @property(ButtonPlus)
    next_step: ButtonPlus = null;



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
        }, this)

        this.next_step.addClick(async () => {
            let data = {
                realName:this.player_name.string,
                idCard:this.player_id.string
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ChangeRealInfo, data);
			
        }, this)
    }

    onClose() {
        this.closeSelf();
    }

    updateChangeRealInfo(msg:any) {
        GameMgr.dataModalMgr.userInfo.realName = msg.realName;
        GameMgr.dataModalMgr.userInfo.idCard = msg.idCard;
        GameMgr.dataModalMgr.userInfo.authentication = 1;
        FormMgr.close(UIConfig.NameAttestation)
        FormMgr.open(UIConfig.SuccessAttestation)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ChangeRealInfo, this.updateChangeRealInfo, this);
    }

    // update (dt) {}
}
