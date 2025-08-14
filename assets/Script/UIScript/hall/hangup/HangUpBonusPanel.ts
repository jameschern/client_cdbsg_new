// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { AdSetType } from "../../../AdSet/AdSetMgr";
import HangUpBonusPanel_Auto from "../../../AutoScripts/HangUpBonusPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { ItemSpecies } from "../item/ItemInfo";
import ItemHangUpBonus from "./ItemHangUpBonus";

const { ccclass, property } = cc._decorator;

const MaxTime = 43200;

@ccclass
export default class HangUpBonusPanel extends UIWindow {


    view: HangUpBonusPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.HangUpRewardInfo, {});
    }

    start() {
        this.showInfo();
        this.schedule(this.refreshTime, 1)
    }

    showInfo() {
        let checkpointTable = GameMgr.dataModalMgr.userInfo.checkpointInfo;
        cc.log(checkpointTable)
        this.view.expNum.string = `+${checkpointTable.awaitExp}/分`;
        for (let i = 0; i < checkpointTable.awaitItem.length; ++i) {
            if (checkpointTable.awaitItem[i].type == ItemSpecies.material || checkpointTable.awaitItem[i].type == ItemSpecies.shard) {
                if (checkpointTable.awaitItem[i].id == 1) {
                    this.view.goldNum.string = `+${checkpointTable.awaitItem[i].number}/分`;
                }
                if (checkpointTable.awaitItem[i].id == 2) {
                    this.view.roleexpNum.string = `+${checkpointTable.awaitItem[i].number}/分`;
                }
            }
        }
    }

    refreshTime() {
        cc.log("refreshTime")
        let curTime = CocosHelper.getCurrentTime();
        let lastTime = GameMgr.dataModalMgr.userInfo.lastReceiveBoxTime;
        let time = Math.floor((curTime - lastTime) / 1000);
        if (time >= MaxTime) {
            this.unschedule(this.refreshTime);
            this.view.hangupTime.string = "12:00:00";
        } else {
            this.view.hangupTime.string = CocosHelper.formatTimeForSecond(time);
        }
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.itemInfo.length / 4);
        // this.listView.numItems = this._curData.taskList.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.itemInfo.slice(idx * 4, end);
        item.getComponent(ItemHangUpBonus).setData(list);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    HangUpRewardInfoCallback(data) {
        cc.log(data)
        this.view.receiveLabel.string = `领取(${data.adAllNumber - data.lookAdNumber})`
        this._curData = data;
        if (data.exp > 0) {
            this._curData.itemInfo.unshift({ type: 1, id: 0, number: data.exp });
        }
        this.reflashList();
    }

    HangUpRewardReceiveCallback(data) {
        cc.log(data)
        GameMgr.dataModalMgr.userInfo.lastReceiveBoxTime = data.lastReceiveBoxTime;
        this.closeSelf();
        FormMgr.open(UIConfig.GetRewardsTips, this._curData.itemInfo);

        if (data.lvInfo) {
            GameMgr.dataModalMgr.userInfo.setUserLvInfo(data.lvInfo);
        }
    }


    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.receive.addClick(() => {
            if (this._curData.itemInfo.length > 0) {
                // AdMgr.ShowRewardVideo(AdType.HangUpBonus,()=>{
                //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.HangUpRewardReceive, {});
                // });
                if(GameMgr.dataModalMgr.userInfo.vip2){
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.HangUpRewardReceive, {});
                }else{
                    GameMgr.AdSetMgr.showReward(AdSetType.hangUpBonus, {});
                }
            } else {
                MoveingTips.popUp("当前暂未获得装备或道具")
            }
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.HangUpRewardInfo, this.HangUpRewardInfoCallback, this);
        EventCenter.on(GameMessageID.HangUpRewardReceive, this.HangUpRewardReceiveCallback, this);
    }


    // update (dt) {}
}
