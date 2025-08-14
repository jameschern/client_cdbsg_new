import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import {  UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";

import BeautifulNumberItem from "./BeautifulNumberItem";

const { ccclass, property } = cc._decorator;



@ccclass
export default class BeautifulNumberList extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
	btn_close: ButtonPlus = null;

    number_list = [];
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();

    }


    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.BEAUTIFUL_NUMBER, {});
    }

 

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(BeautifulNumberItem).setData(this.number_list[idx]);
    }

    //拉到底了
    onReflashRender() {
        console.log('onReflashRender')
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this)

    }
    getNumberList(msg:any) {
        this.number_list = msg;
        this.listView.numItems = msg.length;

    }

    initNetEvents() {
        EventCenter.on(GameMessageID.BEAUTIFUL_NUMBER, this.getNumberList, this);
    }


    // update (dt) {}
}
