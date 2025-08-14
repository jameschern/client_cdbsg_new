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
export default class ItemHorseChange extends cc.Component {

    @property([cc.SpriteFrame])
    bgSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(6);

    @property([cc.SpriteFrame])
    starSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    @property([cc.SpriteFrame])
    btnsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    @property(cc.Node)
    horseQuality: cc.Node = null;

    @property(cc.Node)
    horseStars: cc.Node = null;

    @property(ButtonPlus)
    btn: ButtonPlus = null;

    @property(cc.Label)
    lab_power: cc.Label = null;

    @property(cc.Label)
    lab_btn: cc.Label = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, horseId, cardId) {
        let info = GameMgr.dataModalMgr.getHorseTableByIndex(data.petId);
        cc.log(info)
        this.horseQuality.getComponentInChildren(cc.Label).string = info.name;
        this.node.getComponent(cc.Sprite).spriteFrame = this.bgSpriteFrame[(info.quality - 1)];
        CocosHelper.setItemIcon(`ItemQuality/${info.quality}`, this.horseQuality.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`Items/${info.pic}`, this.horseQuality.getComponentInChildren(cc.Sprite));

        let starInfo = this.checkStar(data.star);
        for (let i = 0; i < this.horseStars.childrenCount; ++i) {
            if (i < starInfo.star) {
                this.horseStars.children[i].active = true;
                this.horseStars.children[i].getComponent(cc.Sprite).spriteFrame = starInfo.icon;
            } else {
                this.horseStars.children[i].active = false;
            }
        }
        if (horseId == data.petId) {
            this.lab_btn.string = "下阵";
            this.btn.node.getComponent(cc.Sprite).spriteFrame = this.btnsSpriteFrame[1];
            this.btn.addClick(() => {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.HorseDown, { cardId: cardId });
            }, this)
        } else {
            if(data.playerCardId){
                this.lab_btn.string = "已上阵";
                this.btn.interactable = false;
            }else{
                this.lab_btn.string = "上阵";
                this.btn.interactable = true;
            }
            this.btn.node.getComponent(cc.Sprite).spriteFrame = this.btnsSpriteFrame[0];
            this.btn.addClick(() => {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.HorseUp, { petId: data.petId, cardId: cardId });
            }, this)
        }
        this.lab_power.string = data.power;
    }

    checkStar(star) {
        let num = 0;
        let icon = this.starSpriteFrame[0];
        if (!star) {
            return { star: num, icon: icon };
        }
        if (star > 5) {
            num = star - 5;
            icon = this.starSpriteFrame[1]
        } else {
            num = star;
        }
        return { star: num, icon: icon };
    }

    // update (dt) {}
}
