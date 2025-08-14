// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import CocosHelper from "../../../Utils/CocosHelper";
import SelectSellItemPanel from "./SelectSellItemPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemSelectSellItemPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>(5);

    @property(cc.Node)
    parent: cc.Node = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    start() {

    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                CocosHelper.setRoleIcon(`Items/${data[i].icon}`, this.itemList[i].getComponentInChildren(cc.Sprite));
                CocosHelper.setRoleIcon(`ItemQuality/${data[i].quality}`, this.itemList[i].getComponent(cc.Sprite));
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    this.parent.getComponent(SelectSellItemPanel).selectSellItem(data[i].id);
                }, this)
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    // update (dt) {}
}
