

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const {ccclass, property} = cc._decorator;

@ccclass
export default class TradeSellPanel  extends UIWindow {
    
    @property(cc.Node)
    sp_icon:cc.Node = null;

    @property(cc.Label)
    lab_name:cc.Label = null;

    @property(cc.Label)
    lab_price:cc.Label = null;

    @property(cc.Label)
    desc_text:cc.Label = null;

    @property(cc.Label)
    desc_text2:cc.Label = null;

    @property(cc.Label)
    lab_price2:cc.Label = null;

    @property(cc.EditBox)
    sell_count:cc.EditBox = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_minus: ButtonPlus = null;

    @property(ButtonPlus)
    btn_add: ButtonPlus = null;

    @property(ButtonPlus)
    btn_max: ButtonPlus = null;

    @property(ButtonPlus)
    btn_sell: ButtonPlus = null;


    sell_itemid:number = 0;
    sell_num:number = 1;
    itemid:number = 1
    max_sell:number = 0;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {

        this.bindBtnsEvent();
        this.initNetEvents();

    }
    public onShow(params: any): void {
        this.updateSellPanel(params)
        console.log(params)
    }

    updateSellPanel(msg:any) {
        
        let item = GameMgr.dataModalMgr.getItemInfoById(msg.itemId);
        this.sell_itemid = msg.id;
        this.lab_name.string = item.name;
        this.lab_price.string = msg.itemPrice;
        this.max_sell = msg.itemNumber;
        this.itemid = msg.itemId
        CocosHelper.setItemIcon(`Items/${item.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.updateSellCount();
    }

    updateSellCount() {
        let item = GameMgr.dataModalMgr.getItemInfoById(this.itemid);
        this.desc_text.string = `出售${this.sell_num}个${item.name}预计可得`;
        this.lab_price2.string = `${this.sell_num * Number(this.lab_price.string)}`;
        this.desc_text2.string = `我可出售${this.max_sell}个， 交易扣5%手续费`
        // this.sell_count.string = `${GameMgr.dataModalMgr.userInfo.xianShi}`;
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_minus.addClick(async () => {
            if(this.sell_num > 1) {
                this.sell_num -= 1;
                this.sell_count.string = `${this.sell_num}`;
            }
            this.updateSellCount();
            console.log('btn_buy')
        }, this)

        this.btn_add.addClick(async () => {
            if(this.sell_num >= this.max_sell) {
                return;
            }
            this.sell_num += 1;
            this.sell_count.string = `${this.sell_num}`;
            this.updateSellCount();
            console.log('btn_add')
        }, this)

        this.btn_max.addClick(async () => {
            this.sell_num = this.max_sell;
            this.sell_count.string = `${this.sell_num}`;
            this.updateSellCount();
        }, this)

        this.btn_sell.addClick(async () => {
            let data = {
                tradingId:this.sell_itemid,
                num:this.sell_num
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_TRADE_WANT, data);
        }, this)

        
    }

    onEditEnd() {
        this.sell_num = parseInt(this.sell_count.string)
        if (this.sell_num > this.max_sell) {
            this.sell_num = this.max_sell
            this.sell_count.string = this.max_sell.toString()
        }
        this.updateSellCount()
    }

    onClose() {
        this.closeSelf();
    }

    updateMarketTrabeWant(msg:any) {
        MoveingTips.popUp("交易成功")
        this.onClose()
        // let itemInfo = GameMgr.dataModalMgr.getItemInfoById(msg.itemId);
        // let reward = [
        //     {
        //         id: msg.itemId,
        //         number: msg.number,
        //         type: itemInfo.type
        //     }
        // ]
        // FormMgr.open(UIConfig.GetRewardsTips, reward);

    }

    initNetEvents() {
        EventCenter.on(GameMessageID.MARKET_TRADE_WANT, this.updateMarketTrabeWant, this);
    }

    // update (dt) {}
}
