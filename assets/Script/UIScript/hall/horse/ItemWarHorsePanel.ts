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
import RedPointNode from "../../alert/RedPointNode";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemWarHorsePanel extends cc.Component {

    @property([cc.Node])
    horseList: cc.Node[] = Array<cc.Node>(2);


    @property([cc.SpriteFrame])
    StarSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        for (let i = 0; i < this.horseList.length; ++i) {
            if (i < data.length) {
                let info = GameMgr.dataModalMgr.getHorseTableByIndex(data[i].petId);
                CocosHelper.setHorseSP(`Horse/${info.pic}/${info.pic}`, this.horseList[i].getChildByName("horseSp").getComponent(sp.Skeleton));
                let infoNode = this.horseList[i].getChildByName("infoBg");
                infoNode.getChildByName("horseLv").getComponent(cc.Label).string = data[i].lv;
                infoNode.getChildByName("horseName").getComponent(cc.Label).string = info.name;
                let starNode = this.horseList[i].getChildByName("starNode");
                let starInfo = this.checkStar(data[i].star);
                this.horseList[i].getChildByName("RedPointNode").getComponent(RedPointNode).cardId = data[i].id;
                this.horseList[i].getChildByName("RedPointNode").getComponent(RedPointNode).onShow();
                for (let j = 0; j < starNode.childrenCount; ++j) {
                    if (j < starInfo.star) {
                        starNode.children[j].active = true;
                        starNode.children[j].getComponent(cc.Sprite).spriteFrame = starInfo.icon;
                    } else {
                        starNode.children[j].active = false;
                    }
                }
                this.horseList[i].getComponent(ButtonPlus).addClick(() => {
                    FormMgr.open(UIConfig.WarHorseInfoPanel, data[i].petId)
                }, this)

                this.horseList[i].active = true;
            } else {
                this.horseList[i].active = false;
            }
        }
    }

    checkStar(star) {
        let num = 0;
        let icon = this.StarSpriteFrame[0];
        if (!star) {
            return { star: num, icon: icon };
        }
        if (star > 5) {
            num = star - 5;
            icon = this.StarSpriteFrame[1]
        } else {
            num = star;
        }
        return { star: num, icon: icon };
    }

    // update (dt) {}
}
