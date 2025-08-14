// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import FlipCardRecordPanel_Auto from "../../../../AutoScripts/FlipCardRecordPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FlipCardRecordPanel extends UIWindow {

    view: FlipCardRecordPanel_Auto;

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
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetFlipCardRecord, {});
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
        let title = "虚妄迷局";
        switch (this._curData[idx].type) {
            case 1:
                title += "-初级";
                break;
            case 2:
                title += "-中级";
                break;
            case 3:
                title += "-高级";
                break;
        }
        item.getChildByName("title").getComponent(cc.Label).string = title;
       
        item.getChildByName("result").getComponentInChildren(cc.Label).string =this._curData[idx].totalTurns;
        item.getChildByName("expend").getComponentInChildren(cc.Label).string = this._curData[idx].createTime;
        item.getChildByName("expend").getComponentInChildren(cc.Label).node.color = this.failColor;
        item.getChildByName("obtained").getComponentInChildren(cc.Label).string = this._curData[idx].getAmount;
        item.getChildByName("obtained").getComponentInChildren(cc.Label).node.color = this.succColor;

    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    GetFlipCardRecordCallback(data) {
        this._curData = data;
        this.reflashList();
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetFlipCardRecord, this.GetFlipCardRecordCallback, this);
    }


    // update (dt) {}
}
