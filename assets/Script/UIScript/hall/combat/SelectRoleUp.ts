// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import RoleCard from "../summon/RoleCard";
import CombatPanel, { RoleSelectStatus } from "./CombatPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SelectRoleUp extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();

    @property(cc.Node)
    parentNode: cc.Node = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
    }

    setData(data) {

        let deployRole = this.parentNode.getComponent(CombatPanel).getDeployRole();
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                let index = deployRole.indexOf(data[i].id);
                if ((index) < 0) {
                    this.itemList[i].getChildByName("select").active = false;
                } else {
                    this.itemList[i].getChildByName("select").active = true;
                }
                this.itemList[i].getComponentInChildren(RoleCard).setData(data[i]);

                this.itemList[i].getComponent(ButtonPlus).addLongClick(() => {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.CardInfo, { cardId: data[i].id });
                }, () => { }, this.itemList[i])



                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    let select = this.parentNode.getComponent(CombatPanel).selectRole({ id: data[i].id, lv: data[i].lv, cardId: data[i].cardId });
                    switch (select) {
                        case RoleSelectStatus.Deploy:
                            this.itemList[i].getChildByName("select").active = true;
                            break;
                        case RoleSelectStatus.DownArray:
                            this.itemList[i].getChildByName("select").active = false;
                            break;
                        case RoleSelectStatus.Max:
                            // this.itemList[i].getChildByName("select").active = false;
                            break;
                    }
                }, this.itemList[i])
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }

        }
    }

    allDownArray() {
        for (let i = 0; i < this.itemList.length; ++i) {
            this.itemList[i].getChildByName("select").active = false;
        }
    }
    // update (dt) {}
}
