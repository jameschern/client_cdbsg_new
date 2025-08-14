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
export default class RoleCard extends cc.Component {

    @property(cc.Sprite)
    Quality: cc.Sprite = null;

    @property([cc.SpriteFrame])
    QualitySpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    @property(cc.Sprite)
    Factions: cc.Sprite = null;

    @property([cc.SpriteFrame])
    FactionsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();


    @property([cc.SpriteFrame])
    starSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);



    @property(cc.Label)
    RoleName: cc.Label = null;

    @property(cc.Label)
    RoleLv: cc.Label = null;

    @property(cc.Sprite)
    RoleIcon: cc.Sprite = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {

        let info = GameMgr.dataModalMgr.getCardInfoById(data.cardId);
        this.node.getComponent(cc.Sprite).spriteFrame = null;
        this.RoleIcon.spriteFrame = null;

        this.RoleName.string = info.name;
        if (data.lv) {
            this.RoleLv.string = `${data.lv}级`;
        }

        this.Quality.spriteFrame = this.QualitySpriteFrame[info.quality - 1];
        this.Factions.spriteFrame = this.FactionsSpriteFrame[info.factions - 1];
        CocosHelper.setRoleIcon(`RoleImg/${info.pic}`, this.RoleIcon);

        let starInfo = this.checkStar(data.star);

        let node = this.node.getChildByName("starNode");

        for (let i = 0; i < node.childrenCount; ++i) {
            if (i < starInfo.star) {
                node.children[i].active = true;
                node.children[i].getComponent(cc.Sprite).spriteFrame = starInfo.icon;
            } else {
                node.children[i].active = false;
            }
        }


        this.Factions.node.active = true;
        this.Quality.node.active = true;
        this.RoleName.node.active = true;
        this.RoleIcon.node.active = true;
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
