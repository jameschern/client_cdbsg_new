// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { AdSetType } from "../../../AdSet/AdSetMgr";
import QuickHangUpBonusPanel_Auto from "../../../AutoScripts/QuickHangUpBonusPanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class QuickHangUpBonusPanel extends UIWindow {

    view: QuickHangUpBonusPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    _isLook = 0;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    public onInit(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.QuickHangUpInfo, {});
    }

    start() {

    }

    QuickRewardReceiveCallback(data) {
        cc.log(data)
        this.closeSelf();

        if (data.exp > 0) {
            data.reward.unshift({ type: 1, id: 0, number: data.exp });
        }

        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
        if (data.lvInfo) {
            GameMgr.dataModalMgr.userInfo.setUserLvInfo(data.lvInfo);
        }
    }

    QuickHangUpInfoCallback(data) {
        cc.log(data)
        let num = (data.adAllNumber + data.moneyAllCount) - (data.lookAdNumber + data.moneyCount);
        if (data.lookAdNumber >= data.adAllNumber) {
            if (data.moneyCount < data.moneyAllCount) {
                this.view.receiveLab.string = `x${data.money} 领取`;
                this._isLook = 0;
                CocosHelper.setAdIconOrGoldIcon(false, this.view.receive.node.getComponentInChildren(cc.Sprite));
            } else {
                this.view.receiveLab.string = `冷却中`;
                this.view.receive.interactable = false;
            }
        } else {
            this._isLook = 1;
            this.view.receiveLab.string = `免费领取`;
            CocosHelper.setAdIconOrGoldIcon(true, this.view.receive.node.getComponentInChildren(cc.Sprite));
        }

        this.view.num.string = num.toString();
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        // this.view.refresh.addClick(() => {
        //     cc.log("刷新");
        //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionRefresh, {});
        // }, this)

        this.view.receive.addClick(() => {
            if(this._isLook){
                // AdMgr.ShowRewardVideo(AdType.QuickHangUpBonus,()=>{
                //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.QuickHangUpRewardReceive, { isLook: this._isLook });
                // })
                if(GameMgr.dataModalMgr.userInfo.vip2){
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.QuickHangUpRewardReceive, { isLook: this._isLook });
                }else{
                    GameMgr.AdSetMgr.showReward(AdSetType.quickHangUpBonus, { isLook: this._isLook });
                }
            }else{
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.QuickHangUpRewardReceive, { isLook: this._isLook });
            }
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.QuickHangUpRewardReceive, this.QuickRewardReceiveCallback, this);
        EventCenter.on(GameMessageID.QuickHangUpInfo, this.QuickHangUpInfoCallback, this);
    }

    // update (dt) {}
}
