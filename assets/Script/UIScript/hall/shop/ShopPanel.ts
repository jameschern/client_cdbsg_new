// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ShopPanel_Auto from "../../../AutoScripts/ShopPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import ItemShopPanel from "./ItemShopPanel";

const { ccclass, property } = cc._decorator;

export enum ShopType {
    goldShop = 4,
    pvpShop = 5,
    horseShop = 501,
}

@ccclass
export default class ShopPanel extends UIWindow {

    view: ShopPanel_Auto;
    // LIFE-CYCLE CALLBACKS:


    @property(ListUtil)
    listView: ListUtil = null;

    _dialogue = "通过关卡2-1后，刷新商店将有机会出现更高级的货物。";
    _dialogueIndex = 0;

    _shopType = ShopType.goldShop;
    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        // this.initDialogue(3);
        this.view.shopType.getChildByName("toggle" + this._shopType).getComponent(cc.Toggle).isChecked = true;
    }

    public onShow(params: any): void {
        if (params) {
            this._shopType = params.type;
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetShopInfo, { shopType: this._shopType });
    }

    showMyCoin(balance) {
        CocosHelper.setItemIcon(`Items/${this._shopType}`, this.view.myCoinImg);
        this.view.myCoinNum.string = balance.toString();
    }

    changeShopType(event) {
        let index = event.node._name.split("e")[1];
        this._shopType = Number(index);
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetShopInfo, { shopType: this._shopType });
    }


    refreshTime() {
        let curTime = CocosHelper.getCurrentTime();
        // let lastTime = GameMgr.dataModalMgr.userInfo.lastReceiveBoxTime;
        // let time = Math.floor((curTime - lastTime) / 1000);
        // if (time >= MaxTime) {
        //     this.unschedule(this.refreshTime);
        //     this.view.hangupTime.string = "12:00:00";
        // } else {
        //     this.view.hangupTime.string = CocosHelper.formatTimeForSecond(time);
        // }
    }


    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemShopPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.RefreshBtn.addClick(() => {
            cc.log("刷新商店")
            this.view.curCoinNum.string = (GameMgr.dataModalMgr.userInfo.xianShi | 0).toString();
            this.view.refreshTipsNode.active = true;
        }, this)

        this.view.closeRefreshTip.addClick(() => {
            this.view.refreshTipsNode.active = false;
        }, this)

        this.view.sureRefresh.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ShopRefresh, { shopType: this._shopType });
        }, this)
    }

    initDialogue(time) {
        this.scheduleOnce(() => {
            this.view.DialogueNode.active = true;
            this.schedule(this.showDialogue, 0.1)
        }, time);
    }

    showDialogue() {

        if (this._dialogueIndex >= this._dialogue.length) {
            this.unschedule(this.showDialogue);
            this.scheduleOnce(() => {
                this.view.DialogueNode.active = false;
                this.view.DialogueLab.string = "";
                this.initDialogue(5);
            }, 10);
            this._dialogueIndex = 0;
            return;
        }
        this.view.DialogueLab.string += this._dialogue[this._dialogueIndex];
        this._dialogueIndex++;
    }

    GetShopInfoCallback(data) {
        cc.log(data);
        this._curData = data.shopInfo;
        this.view.refreshCoin.string = "x" + data.refreshAmount;
        this.showMyCoin(data.balance)
        this.reflashList();
    }

    ShopBuyCallback(data) {
        cc.log(data);
        FormMgr.close(UIConfig.ItemInfo)
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetShopInfo, { shopType: this._shopType });
    }

    ShopRefreshCallback(data) {
        cc.log(data)
        this._curData = data.shopInfo;
        this.view.refreshTipsNode.active = false;
        this.reflashList();
        this.showMyCoin(data.balance)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetShopInfo, this.GetShopInfoCallback, this);
        EventCenter.on(GameMessageID.ShopBuy, this.ShopBuyCallback, this);
        EventCenter.on(GameMessageID.ShopRefresh, this.ShopRefreshCallback, this);
    }

    // update (dt) {}
}
