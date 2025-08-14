// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { RefineMgr } from "../../../Manager/RefineMgr";
import { EventCenter } from "../../../Net/EventCenter";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";


const { ccclass, property } = cc._decorator;

@ccclass
export default class RefineItem extends cc.Component {

    @property(cc.Sprite)
    item_quality: cc.Sprite = null

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(cc.Label)
    item_name: cc.Label = null;

    @property(cc.Label)
    item_count: cc.Label = null;

    itemId: number = -1;
    itemIndex: number = -1;
    onLoad() {

    }
    start() {

    }

    setData(idx: number) {
        let itemId = RefineMgr.ins.props[idx];
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(itemId);
        if (cc.isValid(this.item_icon)) CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.item_icon.getComponent(cc.Sprite));
        if (cc.isValid(this.item_name)) this.item_name.string = itemInfo.name;
        if (cc.isValid(this.item_quality)) CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.item_quality);

        this.node.getComponent(ButtonPlus).addClick(async () => {
            let data = {
                idx: idx,
                itemInfo: itemInfo
            }
            EventCenter.emit("clickRefineItem", data);
            FormMgr.close(UIConfig.RefinePanelPop);//关闭弹窗
        }, this)
    }

    setAddData(idx: number, item?: any) {
        if (item) {
            this.item_icon.active = true;
            let itemArr = RefineMgr.ins.getAddRefineMaterial(item.id);
            let itemInfo = GameMgr.dataModalMgr.getItemInfoById(itemArr[idx]);
            CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.item_icon.getComponent(cc.Sprite));
            let count = RefineMgr.ins.getRefineCount(item.id)[idx];
            this.item_count.string = count;
        } else {
            this.item_icon.active = false;
            this.item_count.string = "";
        }

    }


    // update (dt) {}
}
