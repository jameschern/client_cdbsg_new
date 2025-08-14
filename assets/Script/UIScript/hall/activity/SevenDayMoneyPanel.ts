// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SevenDayMoneyPanel_Auto from "../../../AutoScripts/SevenDayMoneyPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SevenDayMoneyPanel extends UIWindow {
    view: SevenDayMoneyPanel_Auto;


    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetPassInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    showInfo(data) {
        this.showInfo1(data[0]);
        this.showInfo2(data[1]);
        this.showReward1(data[0]);
        this.showReward2(data[1]);
    }

    showInfo1(data){
        if (!data.passStatus) {
            this.view.btnOn.node.active = true;
            this.view.tipDay.string = "累计获得";
            this.view.btnOn.node.getComponentInChildren(cc.Label).string = `x${data.buyMoney} 开启`;
            this.view.btnReceive.node.active = false;
            this.view.tips.string = `开启后连续领取${data.allDay}天奖励`;
        } else {
            this.view.btnOn.node.active = false;
            this.view.btnReceive.node.active = true;
            this.view.tipDay.string = `第${data.day}天`;
            this.view.tips.string = `领取时间: ${data.beginTime}-${data.endTime}`;
            if(!data.todayStatus){
                this.view.btnReceive.interactable = true;
                this.view.status.active = false;
            }else{
                this.view.btnReceive.interactable = false;
                this.view.status.active = true;
            }
        }
    }

    showInfo2(data){
        if (!data.passStatus) {
            this.view.btnOn2.node.active = true;
            this.view.tipDay2.string = "累计获得";
            this.view.btnOn2.node.getComponentInChildren(cc.Label).string = `x${data.buyMoney} 开启`;
            this.view.btnReceive2.node.active = false;
            this.view.tips2.string = `开启后连续领取${data.allDay}天奖励`;
        } else {
            this.view.btnOn2.node.active = false;
            this.view.btnReceive2.node.active = true;
            this.view.tipDay2.string = `第${data.day}天`;
            this.view.tips2.string = `领取时间: ${data.beginTime}-${data.endTime}`;
            if(!data.todayStatus){
                this.view.btnReceive2.interactable = true;
                this.view.status2.active = false;
            }else{
                this.view.btnReceive2.interactable = false;
                this.view.status2.active = true;
            }
        }
    }

    showReward1(data){
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.reward.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.reward.getComponentInChildren(cc.Sprite));
        this.view.reward.getComponentInChildren(cc.Label).string = data.reward.number;
    }

    showReward2(data){
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.reward2.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.reward2.getComponentInChildren(cc.Sprite));
        this.view.reward2.getComponentInChildren(cc.Label).string = data.reward.number;
    }

    GetPassInfoCallback(data) {
        this.showInfo(data);
    }

    BuyPassCallback(data) {
        this.showInfo1(data);
        this.showReward1(data);
    }

    ReceivePassCallback(data) {
        FormMgr.open(UIConfig.GetRewardsTips,[data.reward]);
        this.showInfo1(data);
        this.showReward1(data);
    }

   BuyPass2Callback(data) {
        this.showInfo2(data);
        this.showReward2(data);
    }

    ReceivePass2Callback(data) {
        FormMgr.open(UIConfig.GetRewardsTips,[data.reward]);
        this.showInfo2(data);
        this.showReward2(data);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetPassInfo, this.GetPassInfoCallback, this);
        EventCenter.on(GameMessageID.ReceivePass, this.ReceivePassCallback, this);
        EventCenter.on(GameMessageID.BuyPass, this.BuyPassCallback, this);
        EventCenter.on(GameMessageID.ReceivePass2, this.ReceivePass2Callback, this);
        EventCenter.on(GameMessageID.BuyPass2, this.BuyPass2Callback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.btnReceive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReceivePass, {});
        }, this)

        this.view.btnOn.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.BuyPass, {});
        }, this)

        this.view.btnReceive2.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReceivePass2, {});
        }, this)

        this.view.btnOn2.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.BuyPass2, {});
        }, this)
    }

    // update (dt) {}
}
