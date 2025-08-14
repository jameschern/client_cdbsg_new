// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import CocosHelper from "../../../Utils/CocosHelper";
import ArenaPanel from "./ArenaPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemChallengeArena extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = new Array<cc.Node>(3);

    @property(cc.Node)
    parent: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    showItem(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i >= data.length) {
                this.itemList[i].active = false;
            } else {
                let node = this.itemList[i];
                let headImg = node.getChildByName("headNode").getChildByName("mask").getChildByName("headImg").getComponent(cc.Sprite);;
                let name = node.getChildByName("rankName").getComponent(cc.Label);
                let score = node.getChildByName("rankScore").getChildByName("rankScoreNumber").getComponent(cc.Label);;
                let power = node.getChildByName("rankPower").getChildByName("rankPowerNumber").getComponent(cc.Label);;
                let challenge = node.getChildByName("tiaozhan").getComponent(ButtonPlus);
                CocosHelper.loadImage(data[i].userHeadImg, headImg);
                name.string = data[i].userName;
                power.string = data[i].power;
                score.string = data[i].score;
                challenge.addClick(() => {
                    this.parent.getComponent(ArenaPanel).selectChallenge(data[i].userId);
                }, this);
                this.itemList[i].active = true;
            }
        }
    }

    // update (dt) {}
}
