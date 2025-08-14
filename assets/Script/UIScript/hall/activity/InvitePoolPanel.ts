// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import InvitePoolPanel_Auto from "../../../AutoScripts/InvitePoolPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class InvitePoolPanel extends UIWindow {

    view: InvitePoolPanel_Auto;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.PrizePoolInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    PrizePoolInfoCallback(data) {
        if (data.myNumber == "未满足条件") {
            this.view.myInviteCount.node.color = cc.color(255, 0, 0);
        }
        this.view.myInviteCount.string = data.myNumber;
        this.view.dayCoinLabel.string = data.nowPool;
        this.view.yesterdayCoinLabel.string = data.yesterdayPrizePool;
        this.view.receiveLabel.string = data.canReceiveAmount;
        this.view.yesterDayCount.string = data.yesterdayNumber;
        if (data.receiveStatus == 1) {
            this.view.receive.interactable = true;
        } else {
            this.view.receive.interactable = false;
        }
    }

    PrizePoolReceiveCallback(data) {
        FormMgr.open(UIConfig.GetRewardsTips,data.reward);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.PrizePoolInfo, {});
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.PrizePoolInfo, this.PrizePoolInfoCallback, this);
        EventCenter.on(GameMessageID.PrizePoolReceive, this.PrizePoolReceiveCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.PrizePoolReceive, {});
        }, this)
    }

    // update (dt) {}
}
