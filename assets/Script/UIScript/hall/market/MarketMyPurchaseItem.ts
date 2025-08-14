// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { MarketMgr } from "../../../Manager/MarketMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { ItemSpecies } from "../item/ItemInfo";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MarketMyPurchaseItem extends cc.Component {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_id: cc.Label = null;

    @property(cc.Label)
    lab_price: cc.Label = null;

    @property(cc.Label)
    lab_sold_title: cc.Label = null;

    @property(cc.Label)
    lab_sold: cc.Label = null;

    @property(ButtonPlus)
    btn_cancelled: ButtonPlus = null;

    @property(cc.Node)
    sp_completed: cc.Node = null;

    @property(cc.Node)
    sp_cancelled: cc.Node = null;

    tradingId: number = 0;


    // onLoad () {}

    start() {
        this.btn_cancelled.addClick(async () => {
            MarketMgr.ins.tradingId = this.tradingId;
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_TRADE_CANCEL_BUY, { tradingId: MarketMgr.ins.tradingId });
        }, this)

    }
    ////2我的出售,3是我的求购
    setData(data: any, type) {
        this.tradingId = data.id;
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
        CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_name.string = itemInfo.name;
        this.lab_price.string = data.itemPrice;
        this.lab_sold.string = `${data.itemNumber}/${data.itemAllNumber}`
        this.lab_sold_title.string = type == 2 ? '已售' : '已购'
    }

    // update (dt) {}
}
