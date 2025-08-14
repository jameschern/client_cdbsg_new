// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SignItem extends cc.Component {

    @property(cc.Label)
    item_day: cc.Label = null;
    
    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(cc.Node)
    item_signed: cc.Node = null;

    @property(cc.Label)
    item_name: cc.Label = null;

    // @property(cc.ProgressBar)
    // progress: cc.ProgressBar = null;

    // @property(cc.Label)
    // bar_count: cc.Label = null;


    // onLoad () {}

    start() {

    }

    setData(data:any) {
        let itemInfo = GameMgr.dataModalMgr.getItemInfoById(data.rewardInfo.id);
        this.item_day.string = `第${data.day}天`;
        this.item_name.string = itemInfo.name;
        this.item_signed.active = data.status == 1;
        CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.item_icon.getComponent(cc.Sprite));

    }

    // update (dt) {}
}
