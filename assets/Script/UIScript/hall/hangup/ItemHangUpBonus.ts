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
export default class ItemHangUpBonus extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>(4);

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                if (data[i].type == ItemSpecies.equip) {
                    let path = "Equip/equip_";
                    let itemInfo = GameMgr.dataModalMgr.getEquipInfoById(data[i].id);
                    CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.itemList[i].getComponent(cc.Sprite));
                    CocosHelper.setItemIcon(`${path}${itemInfo.icon}`, this.itemList[i].getChildByName("itemImg").getComponent(cc.Sprite));
                    this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                }
                if (data[i].type == ItemSpecies.material || data[i].type == ItemSpecies.shard) {
                    let path = "Items/";
                    if (data[i].id == 0) {
                        CocosHelper.setItemIcon(`ItemQuality/1`, this.itemList[i].getComponent(cc.Sprite));
                        CocosHelper.setItemIcon(`Items/0`, this.itemList[i].getChildByName("itemImg").getComponent(cc.Sprite));
                        this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                    } else {
                        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data[i].id);
                        CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.itemList[i].getComponent(cc.Sprite));
                        CocosHelper.setItemIcon(`${path}${itemInfo.icon}`, this.itemList[i].getChildByName("itemImg").getComponent(cc.Sprite));
                        this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                    }
                }
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    FormMgr.open(UIConfig.ItemInfo, {
                        id: data[i].id,
                        type: data[i].type,
                        onlyShow: true,
                    })
                },this)
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }

        }
    }

    // update (dt) {}
}
