// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { AdSetType } from "../../../AdSet/AdSetMgr";
import MissionPanel_Auto from "../../../AutoScripts/MissionPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import ItemMission from "./ItemMission";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MissionPanel extends UIWindow {

    view: MissionPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData;
    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start() {
    }

    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionList, {});
    }


    reflashList() {
        // this.listView.numItems = Math.ceil(this._curData.length / 4);
        this._curData.taskList.sort((a, b) => {
            return b.endTime - a.endTime;
        })

        this.listView.numItems = this._curData.taskList.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let end = idx * 4 + 4;
        // let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemMission).setData(this._curData.taskList[idx], this._curData.dispatchCardIdList);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    MissionListCallback(data) {
        cc.log(data)
        this._curData = data;
        this.view.refresh.node.getComponentInChildren(cc.Label).string = `免费刷新(${data.count})`;
        this.reflashList()
    }



    DispatchCallback(data) {
        FormMgr.close(UIConfig.MissionDispatch);

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionList, {});
        // this._curData.dispatchCardIdList = data.dispatchCardIdList;
    }

    MissionRefreshCallback(data) {
        cc.log(data)
        this._curData = data;
        this.view.refresh.node.getComponentInChildren(cc.Label).string = `免费刷新(${data.count})`;
        this.reflashList()
    }

    MissionReceiveAllCallback(data) {
        cc.log(data);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionList, {});
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
    }

    MissionReceiveCallback(data) {
        cc.log(data);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionList, {});
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.MissionList, this.MissionListCallback, this);
        EventCenter.on(GameMessageID.Dispatch, this.DispatchCallback, this);
        EventCenter.on(GameMessageID.MissionRefresh, this.MissionRefreshCallback, this);
        EventCenter.on(GameMessageID.MissionReceiveAll, this.MissionReceiveAllCallback, this);
        EventCenter.on(GameMessageID.MissionReceive, this.MissionReceiveCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.refresh.addClick(() => {
            cc.log("刷新");
            // AdMgr.ShowRewardVideo(AdType.MissionRefresh,()=>{
            //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionRefresh, {});
            // });
            if(GameMgr.dataModalMgr.userInfo.vip2){
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionRefresh, {});
            }else{
                GameMgr.AdSetMgr.showReward(AdSetType.mission, {});
            }
        }, this)

        this.view.oneclickReward.addClick(() => {
            cc.log("一键领取");
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionReceiveAll, {});
        }, this)

        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    // update (dt) {}
}
