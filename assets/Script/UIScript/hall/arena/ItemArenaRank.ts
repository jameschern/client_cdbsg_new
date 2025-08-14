// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemArenaRank extends cc.Component {

    @property([cc.SpriteFrame])
    rankSpriteFrame: cc.SpriteFrame[] = new Array<cc.SpriteFrame>(3);

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_power: cc.Label = null;

    @property(cc.Label)
    lab_score: cc.Label = null;

    @property(cc.Label)
    lab_rank: cc.Label = null;

    @property(cc.Sprite)
    spr_headImg: cc.Sprite = null;

    @property(cc.Sprite)
    spr_rank: cc.Sprite = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, idx) {
        this.lab_name.string = data.userName;
        this.lab_power.string = data.power;
        this.lab_score.string = data.score;
        CocosHelper.loadImage(data.userHeadImg, this.spr_headImg);
        if (idx < 3) {
            this.spr_rank.spriteFrame = this.rankSpriteFrame[idx];
            this.spr_rank.node.active = true;
            this.lab_rank.node.active = false;
        } else {
            this.lab_rank.string = idx + 1;
            this.spr_rank.node.active = false;
            this.lab_rank.node.active = true;
        }



    }
    // update (dt) {}
}
