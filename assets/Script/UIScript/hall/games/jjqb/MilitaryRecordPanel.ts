// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MilitaryRecordPanel_Auto from "../../../../AutoScripts/MilitaryRecordPanel_Auto";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import ItemMilitaryRecord from "./ItemMilitaryRecord";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MilitaryRecordPanel extends UIWindow {

    view: MilitaryRecordPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryRecordInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }



    showHistory() {
        for (let i = 0; i < this.view.historyNode.childrenCount; ++i) {
            if (this._curData.historyList && this._curData.historyList[i]) {
                this.view.historyNode.children[i].getChildByName("count").getComponent(cc.Label).string = `(${this._curData.historyList[i]}次)`;
            }else{
                this.view.historyNode.children[i].getChildByName("count").getComponent(cc.Label).string = `(0次)`;
            }
        }
    }

    reflashList() {
        this.listView.numItems = this._curData.myRecord.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemMilitaryRecord).setData(this._curData.myRecord[idx]);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    GetMilitaryRecordInfoCallback(data) {
        this._curData = data;
        this.reflashList();
        this.showHistory();
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetMilitaryRecordInfo, this.GetMilitaryRecordInfoCallback, this);
    }

    // update (dt) {}
}
