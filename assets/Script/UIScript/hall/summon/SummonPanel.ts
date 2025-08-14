// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { AdSetType } from "../../../AdSet/AdSetMgr";
import SummonPanel_Auto from "../../../AutoScripts/SummonPanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SummonPanel extends UIWindow {

    view: SummonPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    //类型
    _itemId = 0;
    _number = 0;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFreeInfo, {});
    }

    start() {
        this.showInfo();
    }

    showInfo() {
        this.view.normalNum.string = GameMgr.dataModalMgr.userInfo.getItemCount(202);
        this.view.friendNum.string = GameMgr.dataModalMgr.userInfo.getItemCount(203);
        this.view.advancedNum.string = GameMgr.dataModalMgr.userInfo.getItemCount(204);
    }

    GetFreeInfoCallback(data) {
        cc.log(data)
        if (data[202] == 0 || data[202] == 1 || data[202] == 2) {
            this.view.normalOne.string = "免费";
            this.view.extractNormalOne.node.getChildByName("RedPointNode").opacity = 255;
            this.view.extractNormalOne.addClick(() => {
                //如果抽奖券充足
                this._itemId = 202;
                this._number = 1;
                // AdMgr.ShowRewardVideo(AdType.ExtractNormalOne, () => {
                //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 202 });
                // })
                if(GameMgr.dataModalMgr.userInfo.vip2){
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 202 });
                }else{
                    GameMgr.AdSetMgr.showReward(AdSetType.summonNormal, { type: 1, cardPool: 202 });
                }
            }, this);
        } else {
            this.view.normalOne.string = "1";
            this.view.extractNormalOne.node.getChildByName("RedPointNode").opacity = 0;
            this.view.extractNormalOne.addClick(() => {
                //如果抽奖券充足
                this._itemId = 202;
                this._number = 1;
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 202 });
            }, this);
        }
        if (data[204] == 0) {
            this.view.advancedOne.string = "免费";
            this.view.extractAdvancedOne.node.getChildByName("RedPointNode").opacity = 255;
            this.view.extractAdvancedOne.addClick(() => {
                //如果抽奖券充足
                this._itemId = 204;
                this._number = 1;
                // AdMgr.ShowRewardVideo(AdType.ExtractAdvancedOne, () => {
                //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 204 });
                // })
                if(GameMgr.dataModalMgr.userInfo.vip2){
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 204 });
                }else{
                    GameMgr.AdSetMgr.showReward(AdSetType.summonAdvanced, { type: 1, cardPool: 204 });
                }
               
            }, this);
        } else {
            this.view.advancedOne.string = "1";
            this.view.extractAdvancedOne.node.getChildByName("RedPointNode").opacity = 0;
            this.view.extractAdvancedOne.addClick(() => {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 204 });
            }, this);
        }
    }

    bindBtnEvents() {
        this.view.Close.addClick(() => {
            this.closeSelf();
        }, this)

        //normal
        // this.view.extractNormalOne.addClick(() => {
        //     //如果抽奖券充足
        //     this._itemId = 202;
        //     this._number = 1;
        //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 202 });

        // }, this);

        this.view.extractNormalTen.addClick(() => {
            //如果抽奖券充足
            this._itemId = 202;
            this._number = 10;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 2, cardPool: 202 });
        }, this);

        //friend
        this.view.extractFriendOne.addClick(() => {
            //如果抽奖券充足
            this._itemId = 203;
            this._number = 1;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 203 });

        }, this);

        this.view.extractFriendTen.addClick(() => {
            //如果抽奖券充足
            this._itemId = 203;
            this._number = 10;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 2, cardPool: 203 });
        }, this);

        //Advanced
        // this.view.extractAdvancedOne.addClick(() => {
        //     //如果抽奖券充足
        //     this._itemId = 204;
        //     this._number = 1;
        //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 1, cardPool: 204 });

        // }, this);

        this.view.extractAdvancedTen.addClick(() => {
            //如果抽奖券充足
            this._itemId = 204;
            this._number = 10;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, { type: 2, cardPool: 204 });
        }, this);

        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.DrawCard, this.summonCallback, this);
        EventCenter.on(GameMessageID.GetFreeInfo, this.GetFreeInfoCallback, this);
    }

    summonCallback(data) {
        this.showInfo();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFreeInfo, {});
        FormMgr.open(UIConfig.SummonResultPanel, data);
    }
    // update (dt) {}
}
