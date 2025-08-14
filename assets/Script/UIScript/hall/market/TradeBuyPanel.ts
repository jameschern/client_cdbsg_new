

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TradeBuyPanel extends UIWindow {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_price: cc.Label = null;

    @property(cc.Label)
    desc_text: cc.Label = null;

    @property(cc.Label)
    lab_price2: cc.Label = null;

    @property(cc.EditBox)
    buy_count: cc.EditBox = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_minus: ButtonPlus = null;

    @property(ButtonPlus)
    btn_add: ButtonPlus = null;

    @property(ButtonPlus)
    btn_max: ButtonPlus = null;

    @property(ButtonPlus)
    btn_buy: ButtonPlus = null;

    buy_num = 1;
    buy_itemid: number = 0;
    itemid: number = 0
    itemMax: number = 1
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();

    }
    public onShow(params: any): void {
        this.updateTradeBuyPanel(params)
        console.log(params)
    }

    updateTradeBuyPanel(msg: any) {

        let item = GameMgr.dataModalMgr.getItemInfoById(msg.itemId);
        this.buy_itemid = msg.id;
        this.lab_name.string = item.name;
        this.lab_price.string = msg.itemPrice;;
        this.itemid = msg.itemId
        CocosHelper.setItemIcon(`Items/${item.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.itemMax = msg.itemNumber
        this.updateBuyCount();
    }

    updateBuyCount() {
        let item = GameMgr.dataModalMgr.getItemInfoById(this.itemid);
        this.desc_text.string = `购买${this.buy_num}个${item.name}需要支付`;
        this.lab_price2.string = `${this.buy_num * Number(this.lab_price.string)}`;
        this.lab_count.string = `${GameMgr.dataModalMgr.userInfo.lingShi}`;
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_minus.addClick(async () => {
            if (this.buy_num > 1) {
                this.buy_num -= 1;
                this.buy_count.string = `${this.buy_num}`;
            }
            this.updateBuyCount();
            console.log('btn_buy')
        }, this)

        this.btn_add.addClick(async () => {
            this.buy_num += 1;
            if (this.buy_num > this.itemMax) this.buy_num = this.itemMax
            this.buy_count.string = `${this.buy_num}`;
            this.updateBuyCount();
            console.log('btn_add')
        }, this)

        this.btn_max.addClick(async () => {
            this.buy_num = this.itemMax//Math.floor(GameMgr.dataModalMgr.userInfo.lingShi / Number(this.lab_price.string));
            this.buy_count.string = `${this.buy_num}`;
            this.updateBuyCount();
            console.log('btn_max')
        }, this)

        this.btn_buy.addClick(async () => {
            if (GameMgr.dataModalMgr.userInfo.lingShi >= this.buy_num * Number(this.lab_price.string)) {
                let data = {
                    tradingId: this.buy_itemid,
                    num: this.buy_num
                }
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_TRADE_BUY, data);
            } else {
                MoveingTips.popUp("道具不足");
            }
            console.log('btn_buy')
        }, this)


    }

    onEditEnd() {
        this.buy_num = parseInt(this.buy_count.string)
        if (this.buy_num > this.itemMax) {
            this.buy_num = this.itemMax
            this.buy_count.string = this.itemMax.toString()
        }
        this.updateBuyCount()
    }

    onClose() {
        this.closeSelf();
    }

    updateMarketTrabeBuy(msg: any) {

        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(msg.itemId);
        let reward = [
            {
                id: msg.itemId,
                number: msg.number,
                type: itemInfo.type
            }
        ]
        FormMgr.open(UIConfig.GetRewardsTips, reward);

    }

    initNetEvents() {
        EventCenter.on(GameMessageID.MARKET_TRADE_BUY, this.updateMarketTrabeBuy, this);
    }

    // update (dt) {}
}
