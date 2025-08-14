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
export default class ItemTowerRewardPanel extends cc.Component {

    @property(cc.Label)
    lab_title: cc.Label = null;

    @property(cc.Label)
    lab_receive: cc.Label = null;

    @property(ButtonPlus)
    btn_receive: ButtonPlus = null;

    @property(cc.Node)
    rewardNodes: cc.Node = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, curFloor) {
        cc.log(data)

        if (data.status == 0) {
            this.btn_receive.interactable = false;
            this.lab_receive.string = "未完成";
        }
        if (data.status == 1) {
            this.btn_receive.interactable = true;
            this.lab_receive.string = "领取";
        }
        if (data.status == 2) {
            this.btn_receive.interactable = false;
            this.lab_receive.string = "已领取";
        }

        this.btn_receive.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReceiveTowerReward, { floor: data.floor });
        }, this);

        this.lab_title.string = `通关试炼之塔第${data.floor}层(${curFloor - 1}/${data.floor})`;

        for (let i = 0; i < this.rewardNodes.childrenCount; ++i) {
            if (i < data.reward.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.rewardNodes.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.rewardNodes.children[i].getComponentInChildren(cc.Sprite));
                this.rewardNodes.children[i].getComponentInChildren(cc.Label).string = data.reward[i].number;
                this.rewardNodes.children[i].getComponent(ButtonPlus).addClick(()=>{
                    FormMgr.open(UIConfig.ItemInfo, {
                        id: data.reward[i].id,
                        type: data.reward[i].type,
                        onlyShow: true,
                    })
                },this)
                this.rewardNodes.children[i].active = true;
            } else {
                this.rewardNodes.children[i].active = false;
            }
        }
    }
    // update (dt) {}
}
