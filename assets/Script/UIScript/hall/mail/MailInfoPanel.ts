// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MailInfoPanel_Auto from "../../../AutoScripts/MailInfoPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MailInfoPanel extends UIWindow {

    view: MailInfoPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;
    // LIFE-CYCLE CALLBACKS:

    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvent();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start() {

        this.reflashList();
        this.showInfo();
    }

    public onShow(params: any): void {
        this._curData = params;
    }

    showInfo() {
        this.view.mailTitle.string = this._curData.title;
        this.view.mailContent.string = this._curData.context;
        if (this._curData.isRead) {
            this.view.receive.interactable = false;
            this.view.receiveLab.string = "已领取";
        }
    }

    reflashList() {
        // this.view.WJL.active = this._curData.mailList.length <= 0;
        this.listView.numItems = this._curData.attachmentsDetails.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curData.attachmentsDetails[idx]);
        // CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, item.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, item.getComponentInChildren(cc.Sprite));
        item.getChildByName("itemNum").getComponent(cc.Label).string = this._curData.attachmentsDetails[idx].number;
        // item.getComponent(ButtonPlus).addClick(()=>{
        //     FormMgr.open(UIConfig.ItemInfo, {
        //         id: this._curData.attachmentsDetails[idx].id,
        //         type: this._curData.attachmentsDetails[idx].type,
        //         onlyShow: true,
        //     })
        // },this)
    }

    //拉到底了
    onReflashRender() {
    }


    initNetEvents() {
        // EventCenter.on(GameMessageID.GET_ALL_MAILS, this.MailsPanelCallback, this);
    }

    bindBtnEvent() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_ONE_MAIL, { mailId: this._curData.id });
        }, this)
    }

    // update (dt) {}
}
