// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import RedPointNode from "../../alert/RedPointNode";
import RoleCard from "../summon/RoleCard";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemRole extends cc.Component {

    @property([cc.Node])
    itemList: cc.Node[] = Array<cc.Node>();

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
    }

    setData(data) {
        for (let i = 0; i < this.itemList.length; ++i) {
            if (i < data.length) {
                if(data[i].isDeploy){
                    this.itemList[i].getChildByName("isDeploy").active = true;
                }else{
                    this.itemList[i].getChildByName("isDeploy").active = false;
                }
                this.itemList[i].getChildByName("RedPointNode").getComponent(RedPointNode).cardId = data[i].id;
                this.itemList[i].getChildByName("RedPointNode").getComponent(RedPointNode).onShow();
                this.itemList[i].getComponentInChildren(RoleCard).setData(data[i]);
                this.itemList[i].getComponent(ButtonPlus).addClick(() => {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.CardInfo, { cardId: data[i].id });
                }, this.itemList[i])
                this.itemList[i].active = true;
            } else {
                this.itemList[i].active = false;
            }
        }
    }



    // update (dt) {}
}
