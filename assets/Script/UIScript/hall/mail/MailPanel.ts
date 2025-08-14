// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MailPanel_Auto from "../../../AutoScripts/MailPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed, UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";
import ItemMail from "./ItemMail";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MailPanel extends UIWindow {

    view: MailPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    @property(ListUtil)
    listView: ListUtil = null;

    private _curPage: number = 0;
    private _pageNum: number = 10;
    private _hasNewJilu: boolean = true;
    private _curData: any;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvent();

        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start() {
        // this.getMailsBack({mailList:[1,2,3]})
    }

    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_ALL_MAILS_LIST, {});
    }

    getMailsBack(data) {
        if (!this._curData) {
            this._curData = data;
        } else {
            if (data.mailList.length > 0) {
                this._curData.mailList = this._curData.mailList.concat(data.mailList);
            } else {
                this._hasNewJilu = false;
            }
        }
        cc.log(this._curData.mailList.length);
        // this._curData.mailList.sort((a, b) => {
        //     return b.id - a.id;
        // })
        this.reflashList();
    }
    reflashList() {
        // this.view.WJL.active = this._curData.mailList.length <= 0;
        this.listView.numItems = this._curData.mailList.length;
    }

    bindBtnEvent() {
        this.view.Close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.Delete.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.Delete_Mail, {});
        }, this)

        this.view.Receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_ONE_MAIL, {});
        }, this)
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        if (this._curData && this._curData.mailList[idx]) {
            item.getComponent(ItemMail).setData(this._curData.mailList[idx]);
        }
    }

    //拉到底了
    onReflashRender() {
        if (!this._hasNewJilu) return;
        this._curPage += 1;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_ALL_MAILS_LIST, {});
    }

    MailsPanelCallback(data) {
        cc.log(data);
        this._curData = data;
        this.reflashList();
    }

    ReceiveMailCallback(data) {
        cc.log(data)
        FormMgr.close(UIConfig.MailInfoPanel);
        FormMgr.open(UIConfig.GetRewardsTips, data.rewards);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_ALL_MAILS_LIST, {});
    }

    DeleteMailCallback(data) {
        // cc.log(data)
        // this._curData = data;
        // this.reflashList();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_ALL_MAILS_LIST, {});
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GET_ALL_MAILS_LIST, this.MailsPanelCallback, this);
        EventCenter.on(GameMessageID.GET_ONE_MAIL, this.ReceiveMailCallback, this);
        EventCenter.on(GameMessageID.Delete_Mail, this.DeleteMailCallback, this);
    }
    // update (dt) {}
}
