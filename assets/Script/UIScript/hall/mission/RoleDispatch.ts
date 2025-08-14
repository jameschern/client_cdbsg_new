// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import RoleCard from "../summon/RoleCard";
import MissionDiapatch from "./MissionDispatch";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleDispatch extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();

    @property(cc.Node)
    parent: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
    }

    setData(data, disCards) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let index = disCards.indexOf(data[i].id);
                if (index != -1) {
                    this.itemList[i].getComponent(ButtonPlus).interactable = false;
                    this.itemList[i].getChildByName("dispatch").active = true;
                } else {
                    this.itemList[i].getComponent(ButtonPlus).interactable = true;
                    this.itemList[i].getChildByName("dispatch").active = false;
                }
                if (this.parent.getComponent(MissionDiapatch).checkSelectRole(data[i].id)) {
                    this.itemList[i].getChildByName("isSelect").active = true;
                } else {
                    this.itemList[i].getChildByName("isSelect").active = false;
                }

                this.itemList[i].getComponentInChildren(RoleCard).setData(data[i]);
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    let bool = this.parent.getComponent(MissionDiapatch).checkMissionConditions(data[i]);
                    if(bool){
                        this.itemList[i].getChildByName("isSelect").active = true;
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
