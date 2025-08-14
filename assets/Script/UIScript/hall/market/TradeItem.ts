// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";


const { ccclass, property } = cc._decorator;

@ccclass
export default class TradeItem extends cc.Component {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Node)
    sp_item: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_id: cc.Label = null;

    @property(cc.Label)
    lab_price: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(cc.Label)
    btn_lab: cc.Label = null;

    @property(ButtonPlus)
    btn_buy: ButtonPlus = null;
    btn_status: number = 0;
    itemData: any = null;
    // LIFE-CYCLE CALLBACKS:

    trade_type: number = 0;
    onLoad() {

    }
    start() {

        this.btn_buy.addClick(async () => {
            if (this.btn_status == 0) {
                MoveingTips.popUp("已结束");
                return;
            }
            if (this.trade_type == 0) {
                //出售中
                await FormMgr.open(UIConfig.TradeBuyPanel, this.itemData);
            } else {
                //求购中
                await FormMgr.open(UIConfig.TradeSellPanel, this.itemData);
            }

        }, this)

    }

    setData(data: any, type: number) {
        this.trade_type = type;
        this.btn_status = data.status;
        if (this.trade_type == 0) {
            //出售中 
            this.btn_lab.string = data.status == 1 ? "购 买" : "已结束"
            // CocosHelper.setItemIcon(`Items/${1}`, this.sp_item.getComponent(cc.Sprite));
        } else {
            //求购中
            this.btn_lab.string = data.status == 1 ? "出 售" : "已结束"
            // CocosHelper.setItemIcon(`Items/${1}`, this.sp_item.getComponent(cc.Sprite));
        }
        this.lab_price.string = data.itemPrice;
        let item = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
        this.lab_name.string = item.name;
        CocosHelper.setItemIcon(`Items/${item.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_count.string = `剩余:${data.itemNumber}`
        this.lab_id.string = data.userId
        this.itemData = data;
    }
    // update (dt) {}
}
