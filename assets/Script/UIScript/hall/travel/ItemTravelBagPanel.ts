// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemTravelBagPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();

    // LIFE-CYCLE CALLBACKS:

    onLoad() { }

    start() {

    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data[i]);
                cc.log(info)
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.itemList[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.itemList[i].getComponentInChildren(cc.Sprite));
                this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    // update (dt) {}
}
