// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class EquipChangeItem extends cc.Component {

    @property(cc.Label)
    itemNamelabel: cc.Label = null;

    @property(cc.Label)
    itemScorelabel: cc.Label = null;


    @property(cc.Sprite)
    itemQuality: cc.Sprite = null;

    @property(cc.Sprite)
    itemImg: cc.Sprite = null;

    @property(ButtonPlus)
    btnReplace: ButtonPlus = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, cardId) {
        CocosHelper.setItemIcon(`ItemQuality/${data.quality}`, this.itemQuality);
        CocosHelper.setItemIcon(`Equip/equip_${data.icon}`, this.itemImg);
        this.itemScorelabel.string = data.score;
        this.itemNamelabel.string = data.name;

        this.btnReplace.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.Wear, { cardId: cardId, equId: data.id });
        }, this)
    }

    // update (dt) {}
}
