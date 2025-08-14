// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ArenaRecordsPanel_Auto from "../../../AutoScripts/ArenaRecordsPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import ItemArenaRecords from "./ItemArenaRecords";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ArenaRecordsPanel extends UIWindow {


    view: ArenaRecordsPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    // LIFE-CYCLE CALLBACKS:

    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start() {

    }

    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArenaRecords, {});
    }

    reflashList() {
        // this.listView.numItems = Math.ceil(this._curData.length / 4);
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let end = idx * 4 + 4;
        // let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemArenaRecords).setData(this._curData[idx]);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    ArenaRecordsCallback(data){
        this._curData = data;
        this.reflashList();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ArenaRecords, this.ArenaRecordsCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);
    }

    // update (dt) {}
}
