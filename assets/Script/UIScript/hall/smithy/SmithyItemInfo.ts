// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";
import RedPointNode from "../../alert/RedPointNode";
import SmithyPanel from "./SmithyPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SmithyItemInfo extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();

    @property(cc.Node)
    panel: cc.Node = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }


    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let qualityImg = this.itemList[i].getComponent(cc.Sprite);
                let equipImg = this.itemList[i].getChildByName("equip").getComponent(cc.Sprite);
                let starNode = this.itemList[i].getChildByName("starNode");
                let equipInfo = GameMgr.dataModalMgr.getEquipInfoById(data[i].equId);
                CocosHelper.setItemIcon(`Equip/equip_${equipInfo.icon}`, equipImg);
                CocosHelper.setItemIcon(`ItemQuality/${equipInfo.quality}`, qualityImg);

                this.itemList[i].getChildByName("RedPointNode").getComponent(RedPointNode).cardId = data[i].equId;
                this.itemList[i].getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

                for (let j = 0; j < starNode.childrenCount; ++j) {
                    if (j < equipInfo.starLv) {
                        starNode.children[j].active = true;
                    } else {
                        starNode.children[j].active = false;
                    }
                }
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    this.panel.getComponent(SmithyPanel).selectEquip(data[i]);
                }, this.itemList[i]);
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }

        }

    }

    // update (dt) {}
}
