// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import { ItemSpecies } from "../item/ItemInfo";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MaterialItem extends cc.Component {

    @property(cc.Node)
    sp_icon:cc.Node = null;

    @property(cc.Node)
    buy_icon:cc.Node = null;
    
    @property(cc.Label)
    lab_name:cc.Label = null;

    @property(cc.Label)
    lab_count:cc.Label = null;

    @property(ButtonPlus)
    btn_buy:ButtonPlus = null;
    // LIFE-CYCLE CALLBACKS:

    itemData:any = null;

    // onLoad () {}

    start() {
        this.btn_buy.addClick(async () => {
            await FormMgr.open(UIConfig.MarketMaterialPanel,this.itemData)
        }, this)
        // this.getComponent(ButtonPlus).addClick(async () => {
        //     await FormMgr.open(UIConfig.FairyDetailsPanel,this.itemData)
        // }, this)
    }

    setData(data:any) {
        this.lab_count.string = data.price;
        let item = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
        CocosHelper.setItemIcon(`Items/${data.useItemId}`, this.buy_icon.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`Items/${item.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_name.string = item.name;
        this.itemData = data;
    }

    // update (dt) {}
}
