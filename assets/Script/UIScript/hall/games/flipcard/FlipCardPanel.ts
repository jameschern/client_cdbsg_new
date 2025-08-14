// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import FlipCardPanel_Auto from "../../../../AutoScripts/FlipCardPanel_Auto";
import ButtonPlus from "../../../../Common/Components/ButtonPlus";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import FormMgr from "../../../../Manager/FormMgr";
import GameMgr from "../../../../Manager/GameMgr";
import SoundMgr from "../../../../Manager/SoundMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import UIConfig from "../../../../UIConfig";
import CocosHelper from "../../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FlipCardPanel extends UIWindow {

    view: FlipCardPanel_Auto;

    @property(cc.SpriteFrame)
    normalSpriteFrame: cc.SpriteFrame = null;

    @property(cc.SpriteFrame)
    succSpriteFrame: cc.SpriteFrame = null;

    @property(cc.SpriteFrame)
    failSpriteFrame: cc.SpriteFrame = null;

    _curData = null;
    _type = "1";
    _curIndex = 0;
    _showResult = true;
    onLoad() {
        SoundMgr.inst.playBGM("Sounds/xwmj");
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this.getFlipCardInfo();
    }

    getFlipCardInfo() {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFlipCardInfo, { type: this._type });
    }

    showInfo() {
        this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
        this.showQiPan();
        this.showReward();
        this.showType();
    }

    showQiPan() {
        for (let i = 0; i < this.view.layout.childrenCount; ++i) {
            this.showCard(i, this._curData.list[i]);
        }
        this.view.tips.string = this._curData.count;
    }

    resetQiPan() {
        for (let i = 0; i < this.view.layout.childrenCount; ++i) {
            this.showCard(i, 0);
        }
    }

    showQiPanResult(list) {
        for (let i = 0; i < this.view.layout.childrenCount; ++i) {
            this.showCard(i, list[i]);
        }
    }

    showType() {
        this._type = this._curData.type.toString();
        switch (this._type) {
            case "1":
                this.view.curType.string = "初级";
                this.view.flipCardLabel.string = `x10 翻牌`;
                break;
            case "2":
                this.view.curType.string = "中级";
                this.view.flipCardLabel.string = `x50 翻牌`;
                break;
            case "3":
                this.view.curType.string = "高级";
                this.view.flipCardLabel.string = `x100 翻牌`;
                break;
        }
        if (this._curData.status == 0) {
            this.view.flipCard.node.getChildByName("anim").active = false;
        } else {
            this.view.flipCard.node.getChildByName("anim").active = true;
        }
    }

    showReward(data?) {
        if (!data) {
            data = this._curData;
        }
        for (let i = 0; i < this.view.curRewardNode.childrenCount; ++i) {
            if (i < data.nowReward.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.nowReward[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.curRewardNode.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.curRewardNode.children[i].getComponentInChildren(cc.Sprite));
                this.view.curRewardNode.children[i].getComponentInChildren(cc.Label).string = data.nowReward[i].number;
                this.view.curRewardNode.children[i].active = true;
            } else {
                this.view.curRewardNode.children[i].active = false;
            }
        }

        for (let i = 0; i < this.view.nextRewardNode.childrenCount; ++i) {
            if (i < data.nextReward.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.nextReward[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.nextRewardNode.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.nextRewardNode.children[i].getComponentInChildren(cc.Sprite));
                this.view.nextRewardNode.children[i].getComponentInChildren(cc.Label).string = data.nextReward[i].number;
                this.view.nextRewardNode.children[i].active = true;
            } else {
                this.view.nextRewardNode.children[i].active = false;
            }
        }
    }

    showCard(index, type) {
        let target = this.view.layout.children[index];
        CocosHelper.stopTween(target);
        CocosHelper.runTweenSync(target, cc.tween().to(0.1, { scaleX: 0 }).then(cc.callFunc(() => {
            let anim = target.getChildByName("cardAnim").getComponent(cc.Animation);
            switch (type) {
                case 0:
                    target.getComponent(cc.Sprite).spriteFrame = this.normalSpriteFrame;
                    break;
                case 1:
                    target.getComponent(cc.Sprite).spriteFrame = this.succSpriteFrame;
                    anim.play("shanguang")
                    break;
                case -1:
                    target.getComponent(cc.Sprite).spriteFrame = this.failSpriteFrame;
                    anim.play("baozha");
                    break;
            }
        })).to(0.1, { scaleX: 1 }).call(() => {
            // target.getComponent(ButtonPlus).interactable = true;
        }));
    }


    changeType(event) {
        this._type = event.node._name[event.node._name.length - 1];
        this.getFlipCardInfo();
    }

    getFlipCardInfoCallback(data) {
        this._curData = data;
        this.showInfo();
    }

    flipCardCallback(data) {
        this.showCard(data.index, data.result);

        this.view.tips.string = data.count;
        this.showReward(data);
        this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
        if (data.result == -1) {
            this._showResult = true;
            this.scheduleOnce(() => {
                if (this._showResult) {
                    this.showQiPanResult(data.list);
                }
            }, 2)
        }
    }

    BeginFlipCardCallback(data) {
        this.view.flipCard.node.getChildByName("anim").active = true;
        this._curData = data;
    }

    receiveFlipCardRewardCallback(data) {
        this._showResult = false;
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
        this.view.flipCard.node.getChildByName("anim").active = false;
        // this.resetQiPan();
        // this._curData.status = data.status;
        // this.view.tips.string = "12";
        this.getFlipCardInfo();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetFlipCardInfo, this.getFlipCardInfoCallback, this);
        EventCenter.on(GameMessageID.BeginFlipCard, this.BeginFlipCardCallback, this);
        EventCenter.on(GameMessageID.FlipCard, this.flipCardCallback, this);
        EventCenter.on(GameMessageID.ReceiveFlipCardReward, this.receiveFlipCardRewardCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
        }, this)

        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)

        this.view.record.addClick(() => {
            FormMgr.open(UIConfig.FlipCardRecordPanel);
        }, this)

        this.view.rank.addClick(() => {
            FormMgr.open(UIConfig.FlipCardRankPanel);
        }, this)

        this.view.rewardPreview.addClick(() => {
            FormMgr.open(UIConfig.FlipCardRewardPreviewPanel, this._type);
        }, this)

        this.view.changeType.addClick(() => {
            this.view.changeTypeNode.active = !this.view.changeTypeNode.active;
        }, this)

        this.view.flipCard.addClick(() => {
            // if (this._curData.status == 0) {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.BeginFlipCard, { type: this._type });
            // }
        }, this)

        this.view.receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReceiveFlipCardReward, { type: this._type });
        }, this)

        for (let i = 0; i < this.view.layout.childrenCount; ++i) {
            this.view.layout.children[i].getComponent(ButtonPlus).addClick(() => {
                // if(this._curData.status == 1){
                this.view.layout.children[i].getComponent(ButtonPlus).interactable = false;
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.FlipCard, { index: i, type: this._type });
                this.scheduleOnce(() => {
                    this.view.layout.children[i].getComponent(ButtonPlus).interactable = true;
                }, 1)
                // }

            }, this)
        }
    }
    // update (dt) {}



    /*
    1.获取游戏信息
        {
            list: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],//卡牌信息 0未知   1成功   -1失败
            status: 0,//0游戏未开始    1游戏进行中
            type: "1",//1 初级  2 中级    3高级
            reward: [{ type: 1, id: 4, number: 0 }],//奖励信息
            count: 12,//剩余武将卡牌数量
        }

    2.开始游戏
        {
            status:1,   //游戏状态  1进行中   0结束
            count:12,   //剩余武将数量
            reward:[{ type: 1, id: 4, number: 100 }],//奖励信息
        }

    3.翻牌
        {
            status:1,   //游戏状态  1进行中   0结束
            index:0,    //卡牌下标  0-15
            result:1,   //结果 1武将   -1炸弹
            reward:[{ type: 1, id: 4, number: 100 }],//奖励信息
            count:11,   //剩余武将数量
        }

    4.领取奖励
        {
            status:0,   //游戏状态  0结束   1进行中
            reward:[{ type: 1, id: 4, number: 100 }],//奖励信息
        }

    */
}
