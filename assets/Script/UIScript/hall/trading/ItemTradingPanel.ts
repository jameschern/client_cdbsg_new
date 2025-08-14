// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";
import { ItemSpecies } from "../item/ItemInfo";
import TradingPanel from "./TradingPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemTradingPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = new Array<cc.Node>(4);

    @property(cc.Node)
    parent: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ id: data[i].itemId, type: ItemSpecies.material });

                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.itemList[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.itemList[i].getChildByName("itemImg").getComponent(cc.Sprite));
                this.itemList[i].getChildByName("itemNum").getComponent(cc.Label).string = data[i].itemNumber;
                this.itemList[i].getChildByName("price").getComponentInChildren(cc.Label).string = data[i].itemPrice;
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    this.parent.getComponent(TradingPanel).showBuyNode(data[i]);
                }, this)
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    // update (dt) {}
}
