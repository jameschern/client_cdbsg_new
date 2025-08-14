// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RedPacketRecordPanel_Auto from "../../../AutoScripts/RedPacketRecordPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RedPacketRecordPanel extends UIWindow {

    view: RedPacketRecordPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;


    _curData = null;
    _curPage = 0;
    _pageNum = 20;
    _isEnd = false;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);


        GameMgr.dataModalMgr.socketMar.send(GameMessageID.CashOrder, { page: this._curPage, num: this._pageNum });
    }

    start() {

    }

    getOrderInfo() {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.CashOrder, { page: this._curPage, num: this._pageNum });
    }


    reflashList() {
        this.listView.numItems = this._curData.cashList.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let status = "审核中";
        if (this._curData.cashList[idx].status == 3) {
            status = "成功"
        }
        if (this._curData.cashList[idx].status == 4) {
            status = "失败"
        }
        item.getChildByName("type").getComponent(cc.Label).string = `兑换红包${this._curData.cashList[idx].amount}    ${status}`;
        item.getChildByName("time").getComponent(cc.Label).string = this._curData.cashList[idx].createTime;
    }

    //拉到底了
    onReflashRender() {
        if (this._isEnd) return;
        this._curPage += 1;
        this.getOrderInfo();
    }

    CashOrderCallback(data) {
        if (!this._curData) {
            this._curData = data;
        } else {
            if (data.length > 0) {
                this._curData.cashList = this._curData.cashList.concat(data.cashList);
            } else {
                this._isEnd = true;
            }
        }
        this.reflashList();
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.CashOrder, this.CashOrderCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);
    }
    // update (dt) {}
}
