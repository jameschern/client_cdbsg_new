// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import RoleCard from "../summon/RoleCard";
import SplitCardPanel from "./SplitCardPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemSplitCardPanel extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();


    @property(cc.Node)
    parent: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, selectId) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                this.itemList[i].getComponent(RoleCard).setData(data[i]);
                if(data[i].isDeploy){
                    this.itemList[i].getChildByName("isDeploy").active = true;
                    this.itemList[i].getComponent(ButtonPlus).interactable = false;
                }else{
                    this.itemList[i].getChildByName("isDeploy").active = false;
                    this.itemList[i].getComponent(ButtonPlus).interactable = true;
                }
                let index = selectId.indexOf(data[i].id);
                if (index < 0) {
                    this.itemList[i].getChildByName("isSelect").active = false;
                } else {
                    this.itemList[i].getChildByName("isSelect").active = true;
                }
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    let bool = this.parent.getComponent(SplitCardPanel).selectCard(data[i]);
                    if (bool) {
                        this.itemList[i].getChildByName("isSelect").active = true;
                    } else {
                        this.itemList[i].getChildByName("isSelect").active = false;
                    }
                }, this.itemList[i])
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }


    // update (dt) {}
}
