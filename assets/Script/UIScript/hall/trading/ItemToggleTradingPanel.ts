// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemToggleTradingPanel extends cc.Component {


    _ItemInfo = { name: "全部", quality: 0, icon: 0, id: 0 };
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data?) {
        if (data) {
            this._ItemInfo = data;
            CocosHelper.setItemIcon(`ItemQuality/${this._ItemInfo.quality}`, this.node.getChildByName("ItemQuality").getComponent(cc.Sprite));
            CocosHelper.setItemIcon(`Items/${this._ItemInfo.icon}`, this.node.getChildByName("ItemQuality").getComponentInChildren(cc.Sprite));
        } else {
            this.node.getChildByName("ItemQuality").getComponent(cc.Sprite).spriteFrame = null;
            this.node.getChildByName("ItemQuality").getComponentInChildren(cc.Sprite).spriteFrame = null;
        }

        this.node.getChildByName("ItemQuality").getComponentInChildren(cc.Label).string = this._ItemInfo.name;
    }

    getItemName() {
        return this._ItemInfo.name;
    }

    getItemId() {
        return this._ItemInfo.id;
    }

    // update (dt) {}
}
