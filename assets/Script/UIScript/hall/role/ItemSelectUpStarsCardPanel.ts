// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import CocosHelper from "../../../Utils/CocosHelper";
import SelectUpStarsCardPanel from "./SelectUpStarsCardPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemSelectUpStarsCardPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>(4);

    @property([cc.SpriteFrame])
    starSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    @property(cc.Node)
    parent: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        let selectCards = this.parent.getComponent(SelectUpStarsCardPanel).getSelectCards();
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let cardInfo = GameMgr.dataModalMgr.getCardInfoById(data[i].cardId);
                let index = selectCards.indexOf(data[i].id);
                if (index < 0) {
                    this.itemList[i].getChildByName("isSelect").active = false;
                } else {
                    this.itemList[i].getChildByName("isSelect").active = true;
                }
                let starInfo = this.checkStar(data[i].star);
                let node = this.itemList[i].getChildByName("starNode");
                for (let i = 0; i < node.childrenCount; ++i) {
                    if (i < starInfo.star) {
                        node.children[i].active = true;
                        node.children[i].getComponent(cc.Sprite).spriteFrame = starInfo.icon;
                    } else {
                        node.children[i].active = false;
                    }
                }
                CocosHelper.setRoleIcon(`RoleImg/${cardInfo.pic}`, this.itemList[i].getChildByName("cardImg").getComponent(cc.Sprite));
                CocosHelper.setRoleIcon(`Factions/faction${cardInfo.factions}`, this.itemList[i].getChildByName("cardFaction").getComponent(cc.Sprite));
                CocosHelper.setRoleIcon(`RoleQuality/quality${cardInfo.quality - 1}`, this.itemList[i].getComponent(cc.Sprite));
                this.itemList[i].getChildByName("cardName").getComponent(cc.Label).string = cardInfo.name;
                this.itemList[i].getChildByName("cardLv").getComponent(cc.Label).string = data[i].lv + "级";
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    let bool = this.parent.getComponent(SelectUpStarsCardPanel).selectCard(data[i].id);
                    if (bool == 0) {
                        this.itemList[i].getChildByName("isSelect").active = true;
                    }
                    if (bool == 1) {
                        this.itemList[i].getChildByName("isSelect").active = false;
                    }
                }, this)
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    checkStar(star) {
        let num = 0;
        let icon = this.starSpriteFrame[0];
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
