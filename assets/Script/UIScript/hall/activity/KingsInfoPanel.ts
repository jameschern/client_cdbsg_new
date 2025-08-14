// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import KingsInfoPanel_Auto from "../../../AutoScripts/KingsInfoPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import ItemKingsInfoPanel from "./ItemKingsInfoPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class KingsInfoPanel extends UIWindow {

    view: KingsInfoPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curPage = 0;
    _pageNum = 20;
    _isEnd = false;
    _userId = 0;

    _curData = null;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    public onShow(params: any): void {
        this._userId = params;
        this.getMemberInfo();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    reflashList() {
        this.listView.numItems = this._curData.staticsList.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemKingsInfoPanel).setData(this._curData.staticsList[idx]);
    }

    //拉到底了
    onReflashRender() {
        if (this._isEnd) return;
        this._curPage += 1;
        this.getMemberInfo();
    }

    getMemberInfo(){
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetKingsMemberInfo, { userId: this._userId, page: this._curPage, num: this._pageNum });
    }

    GetKingsMemberInfoCallback(data){
        if (!this._curData) {
            this._curData = data;
        } else {
            if (data.staticsList.length > 0) {
                this._curData.staticsList = this._curData.staticsList.concat(data.staticsList);
            } else {
                this._isEnd = true;
            }
        }
        this.reflashList();

        this.view.myCount.string = data.all.allNumber;
        this.view.myIncome.string = data.all.allRevenue;
        this.view.myTransfer.string = data.all.allExpend;
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetKingsMemberInfo, this.GetKingsMemberInfoCallback, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    // update (dt) {}
}
