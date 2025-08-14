// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TowerRewardPanel_Auto from "../../../AutoScripts/TowerRewardPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import ItemTowerRewardPanel from "./ItemTowerRewardPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TowerRewardPanel extends UIWindow {

    view: TowerRewardPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;
    // LIFE-CYCLE CALLBACKS:
    _curData = null;
    _curFloor = 0;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTowerRewardInfo, {});
    }

    start() {

    }

    public onShow(params: any): void {
        this._curFloor = params;
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemTowerRewardPanel).setData(this._curData[idx], this._curFloor);
    }

    //拉到底了
    onReflashRender() {
        // if (!this._hasNewJilu) return;
        // this._curPage += 1;
    }

    GetTowerRewardInfoCallback(data) {
        this._curData = data;
        this.reflashList();
    }

    
    ReceiveTowerRewardCallback(data) {
        cc.log(data)
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTowerRewardInfo, {});
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetTowerRewardInfo, this.GetTowerRewardInfoCallback, this);
        EventCenter.on(GameMessageID.ReceiveTowerReward, this.ReceiveTowerRewardCallback, this);
    }

    // update (dt) {}
}
