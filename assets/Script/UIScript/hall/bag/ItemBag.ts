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
export default class ItemBag extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {

        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let itemInfo;
                this.itemList[i].getComponentInChildren(cc.ProgressBar).progress = 0;
                // if (data[i].type == ItemSpecies.equip) {
                //     itemInfo = GameMgr.dataModalMgr.getEquipInfoById(data[i].id);
                //     CocosHelper.setItemIcon(`Equip/equip_${itemInfo.icon}`, this.itemList[i].getChildByName("Img").getComponent(cc.Sprite));
                //     this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                //     this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                //         FormMgr.open(UIConfig.ItemInfo, data[i])
                //     }, this.itemList[i])
                // }
                if (data[i].type == ItemSpecies.material) {
                    itemInfo = GameMgr.dataModalMgr.getItemInfoById(data[i].id);
                    CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.itemList[i].getChildByName("Img").getComponent(cc.Sprite));
                    this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                    this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                        FormMgr.open(UIConfig.ItemInfo, data[i])
                    }, this.itemList[i])
                }
                // if (data[i].type == ItemSpecies.shard) {
                //     itemInfo = GameMgr.dataModalMgr.getItemInfoById(data[i].id);
                //     this.itemList[i].getComponentInChildren(cc.ProgressBar).progress = data[i].number / itemInfo.synNumber;
                //     this.itemList[i].getComponentInChildren(cc.Label).string = `${data[i].number} / ${itemInfo.synNumber}`;
                //     CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.itemList[i].getChildByName("Img").getComponent(cc.Sprite));
                //     this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                //         FormMgr.open(UIConfig.ItemInfo, data[i])
                //     }, this.itemList[i])
                // }
                // if (data[i].type == ItemSpecies.artifact) {
                //     itemInfo = GameMgr.dataModalMgr.getItemInfoById(data[i].id);
                //     CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.itemList[i].getChildByName("Img").getComponent(cc.Sprite));
                //     this.itemList[i].getComponentInChildren(cc.Label).string = data[i].number;
                //     this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                //         FormMgr.open(UIConfig.ArtifactInfo, {data:data[i]})
                //     }, this.itemList[i])
                // }
                // CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.itemList[i].getComponent(cc.Sprite));

                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }

        }




    }

    // update (dt) {}
}
