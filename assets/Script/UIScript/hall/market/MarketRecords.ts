

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MarketRecordsItem from "./MarketRecordsItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MarketRecords extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Toggle)
    sell_toggle: cc.Toggle = null;

    @property(cc.Toggle)
    buy_toggle: cc.Toggle = null;

    myRecord = [];
    curPage: number = 0;//当前页
    pageNumber: number = 100//每页多少数据
    recordseType: number = 2;//2是出售记录 3是求购记录
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.sendMarketRecords();
    }

    sendMarketRecords() {
        let data = {
            type: this.recordseType,
            page: this.curPage,
            num: this.pageNumber
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_TRADE_RECORD, data);
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)
        this.sell_toggle.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.recordseType = 2;
            this.sendMarketRecords();
        }, this)

        this.buy_toggle.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.recordseType = 3;
            this.sendMarketRecords();
        }, this)


    }
    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(MarketRecordsItem).setData(this.myRecord[idx], this.recordseType);

    }
    //拉到底了
    onReflashRender() {
        if (this.myRecord.length >= this.pageNumber) {
            this.curPage += 1;
            this.sendMarketRecords();
            console.log('onReflashRender')
        }

    }
    onClose() {
        this.closeSelf();
    }

    marketTradeRecord(msg: any) {
        this.myRecord = msg.myRecord;
        this.listView.numItems = msg.myRecord.length;
    }

    initNetEvents() {

        EventCenter.on(GameMessageID.MARKET_TRADE_RECORD, this.marketTradeRecord, this);
    }

    // update (dt) {}
}
