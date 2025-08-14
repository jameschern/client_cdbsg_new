

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MarketMaterialPanel extends UIWindow {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.RichText)
    desc_text: cc.RichText = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_cancel: ButtonPlus = null;

    @property(ButtonPlus)
    btn_ok: ButtonPlus = null;

    @property(cc.EditBox)
    eb_count: cc.EditBox = null;

    @property(ButtonPlus)
    btn_minus: ButtonPlus = null;

    @property(ButtonPlus)
    btn_add: ButtonPlus = null;

    itemData: any = null;

    curCount: number = 1
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();

    }

    public onShow(params: any): void {
        this.itemData = params;
        this.updateMarketBuyPanel(params)

    }

    updateMarketBuyPanel(data: any) {
        let item = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
        let useItem = GameMgr.dataModalMgr.getItemInfoById(data.useItemId);
        CocosHelper.setItemIcon(`Items/${item.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_name.string = item.name;
        this.desc_text.string = `<color=#FFFFFF>确定花费</c><color=#FFE483>${data.price * this.curCount}</color></c><color=#FFFFFF>${useItem.name}购买「${item.name}」么？</color>`
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_cancel.addClick(async () => {
            this.onClose();
        }, this)
        this.btn_ok.addClick(async () => {
            let data = {
                type: this.itemData.shopType,
                id: this.itemData.id,
                number: this.curCount
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_ITEM_BUY, data);
            this.onClose();
        }, this)

        this.btn_minus.addClick(() => {
            this.curCount--
            if (this.curCount < 1)
                this.curCount = 1
            this.eb_count.string = this.curCount.toString()
            this.updateMarketBuyPanel(this.itemData)
        }, this)

        this.btn_add.addClick(() => {
            this.curCount++
            let max = Math.floor(GameMgr.dataModalMgr.userInfo.lingShi / this.itemData.price)
            if (this.curCount > max){
                this.curCount = max
                MoveingTips.popUp("灵石不足")
            }
            this.eb_count.string = this.curCount.toString()
            this.updateMarketBuyPanel(this.itemData)
        }, this)
    }

    onClose() {
        this.closeSelf();
    }

    onEditEnd() {
        let max = Math.floor(GameMgr.dataModalMgr.userInfo.lingShi / this.itemData.price)
        this.curCount = parseInt(this.eb_count.string)
        this.curCount = Number.isNaN(this.curCount) ? 1 : this.curCount
        if (this.curCount > max)
            this.curCount = max
        this.eb_count.string = this.curCount.toString()
        this.updateMarketBuyPanel(this.itemData)
    }


    async openMarketBuySuccess(msg: any) {
        await FormMgr.open(UIConfig.MaterialBuySuccessPanel, msg)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.MARKET_ITEM_BUY, this.openMarketBuySuccess, this);
    }

    // update (dt) {}
}
