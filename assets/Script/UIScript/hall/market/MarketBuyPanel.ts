

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MarketBuyPanel extends UIWindow {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    @property(cc.RichText)
    desc_text: cc.RichText = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_cancel: ButtonPlus = null;

    @property(ButtonPlus)
    btn_ok: ButtonPlus = null;

    @property(sp.Skeleton)
    sp_role: sp.Skeleton = null

    @property(sp.SkeletonData)
    roleEffect: sp.SkeletonData[] = [];

    itemData: any = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.sp_role.skeletonData = this.roleEffect[CultivateMgr.ins.getRoleIndex(this.itemData.itemId)];
        this.sp_role.setAnimation(0, "idle", true);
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
        let count = item.id == 28 ? 1176.667 : (item.id == 27 ? 5883.334 : 11766.667)
        this.lab_count.string = `每半小时修炼产生${count}灵石`
        this.desc_text.string = `<color=#FFFFFF>确定花费</c><color=#FFE483>${data.price}</color></c><color=#FFFFFF>${useItem.name}购买「${item.name}」么？</color>`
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
                number: 1
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MARKET_ITEM_BUY, data);
            this.onClose();
        }, this)


    }

    onClose() {
        this.closeSelf();
    }


    async openMarketBuySuccess(msg: any) {
        await FormMgr.open(UIConfig.MarketBuySuccessPanel, msg)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.MARKET_ITEM_BUY, this.openMarketBuySuccess, this);
    }

    // update (dt) {}
}
