// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GiftCardRankPanel_Auto from "../../../AutoScripts/GiftCardRankPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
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
export default class GiftCardRankPanel extends UIWindow {

    view: GiftCardRankPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;
    
    @property([cc.SpriteFrame])
    isPopSpriteFrames: cc.SpriteFrame[] = Array<cc.SpriteFrame>(3);

    _rankType = 0;
    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GiftRankInfo, { type: this._rankType });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    changeRankType(event) {
        this._rankType = event.node._name.slice(event.node._name.length - 1, event.node._name.length);

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GiftRankInfo, { type: this._rankType });
    }

    showInfo(progress) {
        if (progress >= 100) {
            this.schedule(this.playRewardAnim, 1)
        }
        this.view.progressLabel.string = `${progress}/100`;
        this.view.progressBar.progress = progress / 100;
    }

    showMyRankInfo(rank, score) {
        this.view.myRankNode.getChildByName("rank").getComponent(cc.Label).string = rank > 0 ? rank : "";
        let headImg = this.view.myRankNode.getChildByName("userNode").getChildByName("head").getChildByName("mask").getChildByName("headImg");
        CocosHelper.loadImage(GameMgr.dataModalMgr.userInfo.headUrl, headImg.getComponent(cc.Sprite));
        this.view.myRankNode.getChildByName("userNode").getChildByName("userName").getComponent(cc.Label).string = GameMgr.dataModalMgr.userInfo.userName;
        this.view.myRankNode.getChildByName("flower").getComponentInChildren(cc.Label).string = score;
    }

    GiftRankInfoCallback(data) {
        this._curData = data.topList;
        this.showInfo(data.unReceivePop);
        this.showMyRankInfo(data.myRank, data.myScore)
        this.reflashList();
    }

    GiftRankReceiveCallback(data) {
        this.unschedule(this.playRewardAnim);
        this.view.progressLabel.string = `0/100`;
        this.view.progressBar.progress = 0;
        FormMgr.open(UIConfig.GetRewardsTips, data);
    }
    

    GetTopInfoCallback(data){
        FormMgr.open(UIConfig.RankInfoPanel, data);
    }


    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getChildByName("rank").getComponent(cc.Label).string = (idx + 1).toString();
        let headImg = item.getChildByName("userNode").getChildByName("head").getChildByName("mask").getChildByName("headImg");
        CocosHelper.loadImage(this._curData[idx].userHeadImg, headImg.getComponent(cc.Sprite));
        item.getChildByName("userNode").getChildByName("userName").getComponent(cc.Label).string = this._curData[idx].userName;
        item.getChildByName("flower").getComponentInChildren(cc.Label).string = this._curData[idx].popularity;
        // let isPop =  item.getChildByName("userNode").getChildByName("head").getChildByName("isPop");
        // if (this._curData[idx].isPopular) {
        //     isPop.getComponent(cc.Sprite).spriteFrame = this.isPopSpriteFrames[this._curData[idx].isPopular - 1];
        //     isPop.active = true;
        // } else {
        //     isPop.active = false;
        // }

        item.getComponent(ButtonPlus).addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTopInfo, { userId: this._curData[idx].userId });
        }, this)
    }

    playRewardAnim() {
        CocosHelper.runTweenSync(this.view.reward.node, cc.tween().to(0.25, { scale: 1.2 }).to(0.25, { scale: 1 }));
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.reward.addClick(() => {
            cc.log("奖励")
            if (this.view.progressBar.progress >= 1) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.GiftRankReceive, {});
            }

        }, this)
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.GiftRankInfo, this.GiftRankInfoCallback, this);
        EventCenter.on(GameMessageID.GiftRankReceive, this.GiftRankReceiveCallback, this);
        EventCenter.on(GameMessageID.GetTopInfo, this.GetTopInfoCallback, this);
    }
}
