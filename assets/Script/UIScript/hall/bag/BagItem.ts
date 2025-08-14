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


const { ccclass, property } = cc._decorator;

@ccclass
export default class BagItem extends cc.Component {

    @property(cc.Node)
    bg_select: cc.Node = null;

    @property(cc.Node)
    sp_icon: cc.Node = null;

    @property(cc.Label)
    lab_count: cc.Label = null;

    item_index: number = -1;

    onLoad() {

    }
    start() {
    }
    setData(data: any, index: number) {
        this.item_index = index;
        // if (data[i].type == ItemSpecies.material) {
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data.id);
        // console.log('itemInfo:',itemInfo)
        CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.sp_icon.getComponent(cc.Sprite));
        this.lab_count.string = data.number;
        this.getComponent(ButtonPlus).addClick(() => {
            // FormMgr.open(UIConfig.ItemInfo, data[i])
            //出售接口001047
            console.log('点击item')
        }, this)
        // }
        this.getComponent(ButtonPlus).addClick(async () => {
            EventCenter.emit("clickBagItem", this.item_index);
        }, this)
    }

    // update (dt) {}
}
