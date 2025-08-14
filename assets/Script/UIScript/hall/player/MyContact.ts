

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MyContact extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;


    @property(cc.EditBox)
    lab_wx: cc.EditBox = null;

    @property(cc.EditBox)
    lab_qq: cc.EditBox = null;

    @property(ButtonPlus)
    btn_save: ButtonPlus = null;




    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    public onShow(params: any): void {
        this.updateinfo();
    }
    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
    }
    updateinfo() {
        this.lab_wx.string = GameMgr.dataModalMgr.userInfo.wx ?? ''
        this.lab_qq.string = GameMgr.dataModalMgr.userInfo.qq ?? ''
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        //
        this.btn_save.addClick(async () => {
            let wx = this.lab_wx.string;
            let qq = this.lab_qq.string;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ChangeSocialInfo, { wx: wx, qq: qq })
        }, this)

    }

    onClose() {
        this.closeSelf();
    }

    ChangeSocialInfoCallback(data) {
        MoveingTips.popUp("修改成功");
        GameMgr.dataModalMgr.userInfo.wx = data.wx
        GameMgr.dataModalMgr.userInfo.qq = data.qq
        this.closeSelf()
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ChangeSocialInfo, this.ChangeSocialInfoCallback, this);
    }

    // update (dt) {}
}
