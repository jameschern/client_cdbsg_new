// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemBuyGoodNumberPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = new Array<cc.Node>(2);

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let goodNumber = this.itemList[i].getChildByName("goodNumber").getComponent(cc.Label);
                let goodSprite = this.itemList[i].getChildByName("goodSprite").getComponent(cc.Sprite);
                let disCount = this.itemList[i].getChildByName("discount").getComponentInChildren(cc.Label);
                let title = this.itemList[i].getChildByName("title").getComponent(cc.Label);
                let isSoldOut = this.itemList[i].getChildByName("isSoldOut");
                let btn = this.itemList[i].getChildByName("bg").getComponent(ButtonPlus);

                if (data[i].goodNo) {
                    goodNumber.string = data[i].goodNo;
                    goodNumber.node.active = true;
                    goodSprite.node.active = false;
                    title.string = "靓号";
                    if (data[i].number > 0) {
                        btn.interactable = true;
                        isSoldOut.active = false;
                    } else {
                        btn.interactable = false;
                        isSoldOut.active = true;
                    }

                    btn.addClick(() => {
                        GameMgr.dataModalMgr.socketMar.send(GameMessageID.BuyGoodNumber, { goodNoId: data[i].id });
                    }, this)
                } else {
                    goodNumber.node.active = false;
                    goodSprite.node.active = true;
                    title.string = "人气至尊";
                    btn.addClick(() => {
                        GameMgr.dataModalMgr.socketMar.send(GameMessageID.BuyGoodSprite, {});
                    }, this)
                }
                let price = this.itemList[i].getChildByName("priceBg").getComponentInChildren(cc.Label);
                price.string = data[i].price;

                if (data[i].disCount) {
                    disCount.string = `${data[i].disCount}折`;
                    disCount.node.parent.active = true;
                } else {
                    disCount.string = ``;
                    disCount.node.parent.active = false;
                }

                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }

    // update (dt) {}
}
