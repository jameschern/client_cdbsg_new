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

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemArtifactChange extends cc.Component {


    @property([cc.SpriteFrame])
    bgSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(6);

    @property([cc.SpriteFrame])
    btnsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_lv: cc.Label = null;

    @property(cc.Label)
    lab_atk: cc.Label = null;

    @property(cc.Label)
    lab_hp: cc.Label = null;

    @property(cc.Label)
    lab_btn: cc.Label = null;

    @property(ButtonPlus)
    btn: ButtonPlus = null;

    @property(cc.Sprite)
    spr_item: cc.Sprite = null;

    @property(cc.Sprite)
    spr_itemImg: cc.Sprite = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, cardId) {
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data.id);
        this.node.getComponent(cc.Sprite).spriteFrame = this.bgSpriteFrame[(itemInfo.quality - 1)];
        CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, this.spr_item);
        CocosHelper.setItemIcon(`Items/${itemInfo.icon}`, this.spr_itemImg);
        this.lab_lv.string = "";
        this.lab_name.string = `${itemInfo.name}(${itemInfo.context})`;

        let info = GameMgr.dataModalMgr.getArtifactTableById(data.id);
        this.lab_atk.string = `攻击:${info.atk}`;
        this.lab_hp.string = `生命:${info.hp}`;

        this.btn.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArtifactUp, { cardId: cardId });
        }, this)


        // this.lab_atk


    }

    // update (dt) {}
}
