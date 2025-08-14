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
export default class MarketRecordsItem extends cc.Component {

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_time: cc.Label = null;

    @property(cc.Label)
    lab_count: cc.Label = null;


    @property(cc.Label)
    amount: cc.Label = null;


    // onLoad () {}

    start() {

    }


    //2是出售记录 3是求购记录
    setData(data: any, type: number) {
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
        CocosHelper.setItemIcon(`Items/${data.itemId}`, this.sp_icon.getComponent(cc.Sprite));
        this.amount.string = `${type == 2 ? "+" : "-"}${data.amount}`;
        this.lab_count.string = data.itemNumber;
        this.lab_time.string = data.createTime;
        this.lab_name.string = itemInfo.name;


    }
    // update (dt) {}
}
