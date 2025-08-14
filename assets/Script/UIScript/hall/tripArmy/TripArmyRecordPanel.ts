// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TripArmyRecordPanel_Auto from "../../../AutoScripts/TripArmyRecordPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TripArmyRecordPanel extends UIWindow {

    view: TripArmyRecordPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;


    @property(cc.Color)
    succColor: cc.Color = cc.color(0, 0, 0);

    @property(cc.Color)
    failColor: cc.Color = cc.color(255, 0, 0);

    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TripArmyRecord, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let end = idx * 5 + 5;
        // let list = this._curData.slice(idx * 5, end);
        // item.getComponent(ItemBag).setData(list);
        item.getChildByName("time").getComponent(cc.Label).string = this._curData[idx].createTime;
        if(this._curData[idx].nowNumber > 0){
            item.getChildByName("result").color = this.succColor;
            item.getChildByName("result").getComponent(cc.Label).string = `护送成功`;
        }else{
            item.getChildByName("result").color = this.failColor;
            item.getChildByName("result").getComponent(cc.Label).string = `护送失败`;
        }
        item.getChildByName("startNum").getComponentInChildren(cc.Label).string = this._curData[idx].beginNumber;
        item.getChildByName("endNum").getComponentInChildren(cc.Label).string = this._curData[idx].nowNumber;
        item.getChildByName("startCoin").getComponentInChildren(cc.Label).string = this._curData[idx].amount;
        item.getChildByName("endCoin").getComponentInChildren(cc.Label).string = this._curData[idx].getAmount;

    }

    //拉到底了
    onReflashRender() {
    }

    TripArmyRecordCallback(data) {
        this._curData = data;
        this.reflashList();
    }


    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.TripArmyRecord, this.TripArmyRecordCallback, this);
    }


    // update (dt) {}
}
