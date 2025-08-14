// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ArenaRewardsPanel_Auto from "../../../AutoScripts/ArenaRewardsPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import ItemArenaRewards from "./ItemArenaRewards";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ArenaRewardsPanel extends UIWindow {

    view: ArenaRewardsPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    // LIFE-CYCLE CALLBACKS:

    _rewardsType = 1;
    _endTime = 0;
    _curData = null;
    _list = [];
    _myRank = "";
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start() {
    }

    public onShow(params: any): void {
        this._myRank = params;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArenaRewardPreview, {});
    }

    changeRewardsType(target) {
        this._rewardsType = target.node._name.slice(target.node._name.length - 1, target.node._name.length);
        this.unschedule(this.refreshEndTime);
        this.reflashList();
        this.showMyRewards();
    }

    reflashList() {
        // this.listView.numItems = Math.ceil(this._curData.length / 4);
        // this.unschedule(this.refreshEndTime);
        if (this._rewardsType == 1) {
            this._list = this._curData.dailyReward;
            this._endTime = this._curData.dailyEndTime;
        }

        if (this._rewardsType == 2) {
            this._list = this._curData.seasonReward;
            this._endTime = this._curData.seasonEndTime;
        }
        this.listView.numItems = this._list.length;
        this.schedule(this.refreshEndTime, 1)
    }

    showMyRewards(){
        if (this._rewardsType == 1) {
            this.view.myReward.getComponent(ItemArenaRewards).setData({rank:this._myRank + 1,reward:this._curData.myDailyReward})
        }
        if (this._rewardsType == 2) {
            this.view.myReward.getComponent(ItemArenaRewards).setData({rank:this._myRank + 1,reward:this._curData.mySeasonReward})
        }
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let end = idx * 4 + 4;
        // let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemArenaRewards).setData(this._list[idx]);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    refreshEndTime() {
        let curTime = CocosHelper.getCurrentTime();
        let lastTime = Math.floor((this._endTime - curTime) / 1000);
        if (lastTime > 0) {
            this.view.endTime.string = `奖励发放倒计时:${CocosHelper.formatTimeForSecond(lastTime)}`
        } else {
            this.unschedule(this.refreshEndTime);
            this.view.endTime.string = ``
        }
    }

    ArenaRewardPreviewCallback(data) {
        cc.log(data);
        this._curData = data;
        this.reflashList();
        this.showMyRewards();
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.ArenaRewardPreview, this.ArenaRewardPreviewCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);
    }

    // update (dt) {}
}
