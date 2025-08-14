// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SocialInfoPanel_Auto from "../../../AutoScripts/SocialInfoPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SocialInfoPanel extends UIWindow {

    view: SocialInfoPanel_Auto;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);

        this.view.qq.string = GameMgr.dataModalMgr.userInfo.qq;
        this.view.wechat.string = GameMgr.dataModalMgr.userInfo.wx;

        this.view.editWechat.string = GameMgr.dataModalMgr.userInfo.wx; 
        this.view.editQQ.string =GameMgr.dataModalMgr.userInfo.qq;
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.sure.addClick(() => {
            let wx = this.view.editWechat.string;
            let qq = this.view.editQQ.string;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ChangeSocialInfo, { wx: wx, qq: qq })
        }, this)

        this.view.edit.addClick(() => {
            this.view.editNode.active = !this.view.editNode.active;
        }, this)
    }

    ChangeSocialInfoCallback(data) {
        MoveingTips.popUp("修改成功");
        this.view.editNode.active = false;
        GameMgr.dataModalMgr.userInfo.qq = data.qq;
        GameMgr.dataModalMgr.userInfo.wx = data.wx;

        this.view.qq.string = GameMgr.dataModalMgr.userInfo.qq;
        this.view.wechat.string = GameMgr.dataModalMgr.userInfo.wx;
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.ChangeSocialInfo, this.ChangeSocialInfoCallback, this);
    }

    // update (dt) {}
}
