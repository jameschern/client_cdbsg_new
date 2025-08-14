// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemFriendPanel extends cc.Component {

    @property(cc.Label)
    lab_name: cc.Label = null;

    @property(cc.Label)
    lab_point: cc.Label = null;

    @property(cc.Label)
    lab_power: cc.Label = null;

    @property(cc.Label)
    lab_day: cc.Label = null;

    @property(cc.Label)
    lab_all: cc.Label = null;

    @property(cc.Sprite)
    spr_head: cc.Sprite = null;



    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data) {
        this.lab_power.node.parent.active = false;
        CocosHelper.loadImage(data.headImageUrl, this.spr_head);
        this.lab_name.string = data.name;
        this.lab_day.string = data.todayCreatAnima;
        this.lab_all.string = data.todayCreateIncome;
        this.lab_point.string = CocosHelper.getJoinTime(data.lastLoginTime);
        this.node.getComponent(ButtonPlus).addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SearchFriendInfo, { userNo: data.userNo });
        }, this)
    }

    // update (dt) {}
}
