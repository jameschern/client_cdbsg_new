// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TowerPanel_Auto from "../../../AutoScripts/TowerPanel_Auto";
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
import MoveingTips from "../../alert/MoveingTips";
import ItemTowerPanel from "./ItemTowerPanel";

const { ccclass, property } = cc._decorator;
@ccclass
export default class TowerPanel extends UIWindow {

    view: TowerPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;
    // LIFE-CYCLE CALLBACKS:

    private _curPage: number = 0;
    private _pageNum: number = 10;
    private _hasNewJilu: boolean = true;
    _curData = null;
    _needNumber = 0;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvent();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTowerInfo, {});
    }


    start() {
    }

    public onShow(params: any): void {
    }

    showInfo() {
        if (this._curData.todayFreeCount >= this._curData.allFreeCount) {
            if (this._curData.todayMoneyCount >= this._curData.allMoneyCount) {
                this._needNumber = -1;
            } else {
                this._needNumber = this._curData.needMoney;
            }
        } else {
            this._needNumber = 0;
        }

        this.view.sweepCount.string = "今日剩余扫荡次数:" + ((this._curData.allFreeCount + this._curData.allMoneyCount) - (this._curData.todayFreeCount + this._curData.todayMoneyCount));
    }

    reflashList() {
        this.showInfo();
        this.listView.numItems = this._curData.towerArray.length;
        this.listView.scrollTo(this.listView.numItems, 0.05, 0, false);
        // if (this._curData.nowFloor == 1) {
           
        // } 
        // else {
        //     for (let i = this._curData.towerArray.length - 1; i >= 0; --i) {
        //         if (this._curData.towerArray[i].floor == this._curData.nowFloor) {
        //             let count = (this._curData.towerArray.length - i) + 1;
        //             this.listView.scrollTo(count, 0, 1, false);
        //             return;
        //         }
        //     }
        // }

    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let data = this._curData.towerArray[(this._curData.towerArray.length - 1) - idx];
        item.getComponent(ItemTowerPanel).setData(data, this._curData.nowFloor, this._needNumber);
    }

    //拉到底了
    onReflashRender() {
        // if (!this._hasNewJilu) return;
        // this._curPage += 1;
    }

    GetTowerInfoCallback(data) {
        cc.log(data);
        this._curData = data;
        this.reflashList();
    }


    TowerSweepCallback(data) {
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTowerInfo, {});
    }

    changeTowerCallback(data) {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTowerInfo, {});
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetTowerInfo, this.GetTowerInfoCallback, this);
        EventCenter.on(GameMessageID.TowerSweep, this.TowerSweepCallback, this);
        EventCenter.on("changeTower", this.changeTowerCallback, this);
    }

    bindBtnEvent() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.rank.addClick(() => {
            FormMgr.open(UIConfig.RankPanel,4)
        }, this)

        this.view.reward.addClick(() => {
            FormMgr.open(UIConfig.TowerRewardPanel, this._curData.nowFloor)
        }, this)

        // this.view.sweep.addClick(() => {
        //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.TowerSweep, {});
        // }, this)
        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    // update (dt) {}
}
