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
export default class ProductItem extends cc.Component {
    
    @property(cc.Node)
    sp_icon:cc.Node = null;

    @property(cc.Label)
    lab_name:cc.Label = null;

    @property(ButtonPlus)
    btn_item:ButtonPlus = null;




    btn_status:number = 0;
    itemData:any = null;
    // LIFE-CYCLE CALLBACKS:
    
    trade_type:number = 0;
    onLoad () {

    }
    start() {

        this.btn_item.addClick(async () => {
            EventCenter.emit("clickProductItem", this.itemData);
        }, this)

    }

    setData(data:any) {
        this.itemData = data;
        CocosHelper.setItemIcon(`Items/${data.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_name.string = data.name;
    }
    // update (dt) {}
}
