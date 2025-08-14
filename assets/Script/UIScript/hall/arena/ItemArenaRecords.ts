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
export default class ItemArenaRecords extends cc.Component {

    @property([cc.SpriteFrame])
    typeSpriteFrame: cc.SpriteFrame[] = new Array<cc.SpriteFrame>(4);

    @property([cc.Font])
    scoreFonts: cc.Font[] = new Array<cc.Font>(2);

    @property(cc.Sprite)
    type: cc.Sprite = null;

    @property(cc.Sprite)
    headImg: cc.Sprite = null;

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_power: cc.Label = null;

    @property(cc.Label)
    lab_score: cc.Label = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        cc.log(data)
        this.type.spriteFrame = this.typeSpriteFrame[data.result - 1];
        CocosHelper.loadImage(data.targetHeadImg, this.headImg);

        
        this.lab_name.string = data.targetName;
        this.lab_power.string = data.targetPower;

        let score = data.score;
        if (data.score < 0) {
            this.lab_score.font = this.scoreFonts[1]
        } else {
            this.lab_score.font =this.scoreFonts[0];
            score = "+" + score;
        }
        this.lab_score.string = score;

    }

    // update (dt) {}
}
