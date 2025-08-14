

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { MarketMgr } from "../../../Manager/MarketMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import FairyItem from "./FairyItem";
import MaterialItem from "./MaterialItem";
import TradeItem from "./TradeItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MarketPanel extends UIFixed {

    @property(cc.Toggle)
    toggle1: cc.Toggle = null;
    @property(cc.Toggle)
    toggle2: cc.Toggle = null;
    @property(cc.Toggle)
    toggle3: cc.Toggle = null;
    @property(ListUtil)
    fairylistView: ListUtil = null;
    @property(ListUtil)
    materiallistView: ListUtil = null;
    @property(ListUtil)
    tradelistView: ListUtil = null;
    @property(cc.Node)
    material_content: cc.Node = null;
    @property(cc.Prefab)
    material_item: cc.Prefab = null;
    @property(cc.Node)
    trade_roll: cc.Node = null;
    @property(cc.Node)
    trade_content: cc.Node = null;
    @property(cc.Prefab)
    trade_item: cc.Prefab = null;
    @property(cc.Toggle)
    trade_toggle1: cc.Toggle = null;
    @property(cc.Toggle)
    trade_toggle2: cc.Toggle = null;
    @property(ButtonPlus)
    btn_search: ButtonPlus = null;
    @property(ButtonPlus)
    btn_select: ButtonPlus = null;
    @property(cc.Label)
    item_name: cc.Label = null;
    @property(ButtonPlus)
    btn_records: ButtonPlus = null;
    @property(ButtonPlus)
    btn_sold: ButtonPlus = null;
    @property(ButtonPlus)
    btn_buy: ButtonPlus = null;

    tradeList = [];
    marketType: number = 0;
    curPage: number = 0;//当前页
    pageNumber: number = 100//每页多少数据
    tradeType: number = 0;//0出售中,1求购中
    // onLoad () {}

    start() {
        this.initMarketPanel();
        this.bindBtnsEvent();
        this.initNetEvents();
        this.marketType = 1;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_INFO, { type: 1 });
    }

    initMarketPanel() {
        this.fairylistView.node.active = true;
        this.materiallistView.node.active = false;
        this.trade_roll.active = false;
    }
    updateMarketInfo(msg: any) {
        if (this.marketType == 1) {
            MarketMgr.ins.storesList[this.marketType] = msg;
            this.fairylistView.numItems = MarketMgr.ins.storesList[this.marketType].length;
        } else if (this.marketType == 2) {
            MarketMgr.ins.storesList[this.marketType] = msg;
            this.materiallistView.numItems = MarketMgr.ins.storesList[this.marketType].length;
        } else if (this.marketType == 3) {
            this.tradeType = msg.type;
            MarketMgr.ins.storesList[this.marketType] = msg.tradings
            this.tradeList = MarketMgr.ins.storesList[this.marketType];
            this.tradelistView.numItems = this.tradeList.length;
        }

    }

    clickAddOrCancelSell(msg: any) {
        let tradings = MarketMgr.ins.storesList[this.marketType];
        for (let i: number = 0; i < tradings.length; i++) {
            if (tradings[i].id == MarketMgr.ins.tradingId) {
                tradings.splice(i, 1);
                break;
            }
        }
        this.tradelistView.numItems = tradings.length;

    }
    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {

        if (this.marketType == 3) {
            item.getComponent(TradeItem).setData(this.tradeList[idx], this.tradeType);
        } else if (this.marketType == 2) {
            item.getComponent(MaterialItem).setData(MarketMgr.ins.storesList[this.marketType][idx]);
        } else {
            item.getComponent(FairyItem).setData(MarketMgr.ins.storesList[this.marketType][idx]);
        }

    }
    //拉到底了
    onReflashRender() {
        if (this.marketType == 3 && MarketMgr.ins.storesList[this.marketType].length >= this.pageNumber) {
            this.curPage += 1;
            this.sendTradeMsg();
            console.log('onReflashRender')
        }

    }
    clickProductItem(data: any) {
        if (data.isRelease) return;
        this.item_name.string = data.name;
        let tradings = MarketMgr.ins.storesList[this.marketType];
        let select_arr = [];
        for (let i: number = 0; i < tradings.length; i++) {
            if (tradings[i].itemId == data.id) {
                select_arr.push(tradings[i]);
            }
        }
        this.tradeList = select_arr;
        this.tradelistView.numItems = this.tradeList.length;

        FormMgr.close(UIConfig.ProductListPop);

    }
    initNetEvents() {
        EventCenter.on(GameMessageID.MARKET_INFO, this.updateMarketInfo, this);
        EventCenter.on(GameMessageID.MARKET_TRADE_INFO, this.updateMarketInfo, this);
        EventCenter.on("clickProductItem", this.clickProductItem, this);
        EventCenter.on("clickTradeItem", this.clickTradeItem, this);
        EventCenter.on("clickAddOrCancelSell", this.clickAddOrCancelSell, this);
        EventCenter.on(GameMessageID.MARKET_RELEASE_SELL, this.noticeUpdate, this);
        EventCenter.on(GameMessageID.MARKET_RELEASE_BUY, this.noticeUpdate, this);
        EventCenter.on(GameMessageID.MARKET_TRADE_WANT, this.noticeUpdate, this);
    }
    noticeUpdate() {
        this.sendTradeMsg()
    }

    bindBtnsEvent() {

        // this.btn_exit.addClick(async () => {
        //     this.closeSelf();
        // }, this)
        this.toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.fairylistView.node.active = true;
            this.materiallistView.node.active = false;
            this.trade_roll.active = false;
            this.marketType = 1;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_INFO, { type: 1 });
        }, this)

        this.toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.fairylistView.node.active = false;
            this.materiallistView.node.active = true;
            this.trade_roll.active = false;
            this.marketType = 2;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_INFO, { type: 2 });
        }, this)

        this.toggle3.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.fairylistView.node.active = false;
            this.materiallistView.node.active = false;
            this.trade_roll.active = true;
            this.btn_buy.node.active = false;
            this.btn_sold.node.active = true;
            this.marketType = 3;
            this.tradeType = 0;
            this.sendTradeMsg()
            // GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_INFO, { type: 3 });
            // this.updateTradeContent(1);
        }, this)

        this.trade_toggle1.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.btn_buy.node.active = false;
            this.btn_sold.node.active = true;
            this.tradeType = 0;
            this.sendTradeMsg()
            // this.updateTradeContent(1);
            console.log("trade_toggle1")
        }, this)

        this.trade_toggle2.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.btn_buy.node.active = true;
            this.btn_sold.node.active = false;
            this.tradeType = 1;
            this.sendTradeMsg()
            // this.updateTradeContent(2);
            console.log("trade_toggle2")
        }, this)

        this.btn_search.addClick(async () => {
            console.log("btn_search")
        }, this)
        this.btn_select.addClick(async () => {
            await FormMgr.open(UIConfig.ProductListPop, MarketMgr.ins.storesList[this.marketType]);
        }, this)
        this.btn_records.addClick(async () => {
            await FormMgr.open(UIConfig.MarketRecords);
        }, this)
        this.btn_records.addClick(async () => {
            await FormMgr.open(UIConfig.MarketRecords);
        }, this)
        this.btn_sold.addClick(async () => {
            await FormMgr.open(UIConfig.MarketMySale);
        }, this)
        this.btn_buy.addClick(async () => {
            await FormMgr.open(UIConfig.MarketMyPurchase);
        }, this)
    }

    sendTradeMsg() {
        let data = {
            type: this.tradeType,
            page: this.curPage,
            num: this.pageNumber,
            itemId: 0
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_TRADE_INFO, data);
        this.item_name.string = "商品列表";
    }


    clickTradeItem(data) {
        FormMgr.open(data.prefabUrl);
    }

    // update (dt) {}
}
