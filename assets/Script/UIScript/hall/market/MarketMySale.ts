

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { MarketMgr } from "../../../Manager/MarketMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MarketMySaleItem from "./MarketMySaleItem";


const {ccclass, property} = cc._decorator;

@ccclass
export default class MarketMySale extends UIWindow {
    
    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Prefab)
    my_sale: cc.Prefab = null;


    @property(ButtonPlus)
    btn_release: ButtonPlus = null;


    curPage:number = 0;//当前页
    pageNumber:number = 100//每页多少数据
    tradeType:number = 2;//2我的出售,3是我的求购
    tradings = [];
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.sendTradeMsg();
    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_release.addClick(async () => {
            await FormMgr.open(UIConfig.MarketReleaseSale,this.tradeType);
        }, this)



        
    }
    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {

        // if(this.marketType == 3) {
            item.getComponent(MarketMySaleItem).setData(this.tradings[idx]);
        // } else {
        //     item.getComponent(FairyItem).setData(MarketMgr.ins.storesList[this.marketType][idx]);
        // }

    }
    //拉到底了
    onReflashRender() {
        if(this.tradings.length > this.pageNumber) {
            this.curPage += 1;
            this.sendTradeMsg();
            console.log('onReflashRender')
        }
    }

    sendTradeMsg() {
        let data = {
            type:this.tradeType,
            page:this.curPage,
            num:this.pageNumber,
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_MY_BUY_WANT, data);
    }
    onClose() {
        this.closeSelf();
    }

    MarketBuySuccess() {
        
        
    }

    marketMyBuyWant(msg:any) {
        this.tradings = msg.tradings;
        this.listView.numItems = msg.tradings.length;
    }


    marketTradeCancelSell() {
        EventCenter.emit("clickAddOrCancelSell", MarketMgr.ins.tradingId);
        for(let i :number = 0; i < this.tradings.length; i++) {
            if(this.tradings[i].id == MarketMgr.ins.tradingId) {
                this.tradings.splice(i,1);
                break;
            }
        }
        this.listView.numItems = this.tradings.length;
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.MARKET_MY_BUY_WANT, this.marketMyBuyWant, this);
        EventCenter.on(GameMessageID.MARKET_TRADE_CANCEL_SELL, this.marketTradeCancelSell, this);
    }

    // update (dt) {}
}
