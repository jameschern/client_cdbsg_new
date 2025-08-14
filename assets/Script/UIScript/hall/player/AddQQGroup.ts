

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";

const {ccclass, property} = cc._decorator;

@ccclass
export default class AddQQGroup extends UIWindow {
    
    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ButtonPlus)
    btn_copy: ButtonPlus = null;

    @property(cc.Label)
	lab_qq: cc.Label = null;

    qq_code:number = 0;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.ADD_QQ_GROUP, {});
        
    }
    updateinfo(msg) {
        this.qq_code = msg;
        this.lab_qq.string = `交流群：${msg}`
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.ADD_QQ_GROUP, this.updateinfo, this);
    }
    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
        }, this)

        //复制 
        this.btn_copy.addClick(async () => {
            NativeMgr.copyTxt(this.qq_code + "")
            MoveingTips.popUp("复制成功");
        }, this)

        
    }

    onClose() {
        this.closeSelf();
    }


    // update (dt) {}
}
