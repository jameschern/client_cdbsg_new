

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
export default class MarketReleaseSale extends UIWindow {


    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(cc.Label)
    sell_count: cc.Label = null;

    @property(cc.Node)
    buy_node: cc.Node = null;

    @property(cc.Label)
    lab_price: cc.Label = null;

    @property(cc.Label)
    edit_price: cc.Label = null;

    @property(cc.EditBox)
    edit_count: cc.EditBox = null;

    @property(ButtonPlus)
    btn_select: ButtonPlus = null;


    @property(ButtonPlus)
    btn_release: ButtonPlus = null;

    @property(cc.Node)
    node_select: cc.Node = null;

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(cc.Label)
    item_name: cc.Label = null;

    @property(cc.Node)
    item_icon2: cc.Node = null;

    @property(cc.Node)
    xianshi_node: cc.Node = null;

    @property(cc.Label)
    lab_select: cc.Label = null;

    @property(cc.Label)
    my_xianshi: cc.Label = null;

    @property(cc.Label)
    lab_select2: cc.Label = null;

    @property(cc.Label)
    lab_sell_price: cc.Label = null;

    @property(cc.Label)
    lab_sell_count: cc.Label = null;

    @property(cc.Label)
    lab_title: cc.Label = null;

    itemData: any = null;
    isSelect: boolean = false;

    tradeType: number = 0;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    public onShow(params: any): void {
        this.tradeType = params;
        console.log('params:', params)
        if (this.tradeType == 2) {
            this.lab_title.string = "发布出售";
            this.lab_select.string = "选择出售的商品";
            this.lab_select2.string = "出售";
            this.sell_count.string = "可卖数量:0"
            this.lab_sell_price.string = "出售单价";
            this.lab_sell_count.string = "出售数量";
            this.edit_count.placeholder = "输入出售数量";
            // this.edit_price.placeholder = "输入单价";
            this.sell_count.node.active = true;
            this.buy_node.active = false;
            this.xianshi_node.active = false;
        } else {
            this.lab_title.string = "发布求购";
            this.lab_select.string = "选择求购的商品";
            this.lab_select2.string = "求购";
            this.sell_count.string = "预计支付:0"
            this.lab_sell_price.string = "求购单价";
            this.lab_sell_count.string = "求购数量";
            this.edit_count.placeholder = "输入求购数量";
            // this.edit_price.placeholder = "输入单价";
            this.buy_node.active = true;
            this.sell_count.node.active = false;
            this.xianshi_node.active = true;
        }

        // this.itemData = params;
        this.updateMarketReleaseSale()

    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_select.addClick(async () => {
            if (this.tradeType == 2) {
                await FormMgr.open(UIConfig.ProductListPop);
            } else {
                await FormMgr.open(UIConfig.ProductListPop, GameMgr.dataModalMgr.getCanExchangeItems(-1));
            }
        }, this)

        this.btn_release.addClick(async () => {
            if (this.itemData) {
                let data = {
                    price: Number(this.edit_price.string),
                    itemId: this.itemData.id,
                    num: Number(this.edit_count.string)
                }
                if (this.tradeType == 2) {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_RELEASE_SELL, data);
                } else {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_RELEASE_BUY, data);
                }

            }

        }, this);

        // this.edit_price.node.on("editing-did-ended", function (event) {
        //     if (!this.isSelect) return
        //     this.edit_price.string = event.string || 1;
        //     this.updateSellCount();
        // }, this)

        this.edit_count.node.on("editing-did-ended", function (event) {
            if (!this.isSelect) return
            let num = event.string;
            if (this.tradeType == 2) {
                let total = GameMgr.dataModalMgr.userInfo.getItemCount(this.itemData.id);
                if (Number(event.string) > total) {
                    num = total;
                }
            } else {
                let n = parseInt(event.string)
                n = n > 9999 ? 9999 : n
                let m = Math.floor(GameMgr.dataModalMgr.userInfo.lingShi)
                num = Math.min(m, n)
            }
            this.edit_count.string = num || 1;
            this.updateSellCount();
        }, this)

    }

    updateMarketReleaseSale() {
        this.lab_select.node.active = !this.isSelect;
        this.node_select.active = !this.lab_select.node.active;
        if (this.node_select.active) {
            CocosHelper.setItemIcon(`Items/${this.itemData.id}`, this.item_icon.getComponent(cc.Sprite));
            CocosHelper.setItemIcon(`Items/${this.itemData.id}`, this.item_icon2.getComponent(cc.Sprite));
            this.item_name.string = this.itemData.name;
            this.edit_price.string = this.itemData.tradPrice;
            this.edit_count.string = "1";
            this.updateSellCount();
        }
        this.my_xianshi.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
    }
    updateSellCount() {
        if (!this.itemData) return

        if (this.tradeType == 2) {
            let total = GameMgr.dataModalMgr.userInfo.getItemCount(this.itemData.id);
            this.sell_count.string = `可卖数量:${total}`;
        } else {
            let totalPrice = (Number(this.edit_count.string) * Number(this.edit_price.string))
            this.lab_price.string = `${totalPrice}`;
        }


    }
    clickProductItem(data: any) {
        this.itemData = data;
        this.isSelect = true;
        this.updateMarketReleaseSale();
        FormMgr.close(UIConfig.ProductListPop);

    }

    getSellCount(id: number): number {
        let num: number = 0;

        return num;
    }
    onClose() {
        this.closeSelf();
    }

    marketReleaseSell(msg: any) {
        if (msg.itemId) {
            MoveingTips.popUp("出售成功");
            this.onClose()
            FormMgr.close(UIConfig.MarketMySale)
            FormMgr.close(UIConfig.MarketMyPurchase)
        }
    }

    marketReleaseBuy(msg: any) {
        MoveingTips.popUp("求购成功");
        this.onClose()
        FormMgr.close(UIConfig.MarketMySale)
        FormMgr.close(UIConfig.MarketMyPurchase)
    }

    initNetEvents() {
        EventCenter.on("clickProductItem", this.clickProductItem, this);
        EventCenter.on(GameMessageID.MARKET_RELEASE_SELL, this.marketReleaseSell, this);
        EventCenter.on(GameMessageID.MARKET_RELEASE_BUY, this.marketReleaseBuy, this);

    }

    // update (dt) {}
}
