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
export default class ItemInvitePursePanel extends cc.Component {

    @property(cc.Label)
    lab_title: cc.Label = null;

    @property(cc.Label)
    lab_coin: cc.Label = null;

    @property(cc.Label)
    lab_btn: cc.Label = null;

    @property(ButtonPlus)
    btn: ButtonPlus = null;

    @property(cc.Node)
    condition1: cc.Node = null;

    @property(cc.Node)
    condition2: cc.Node = null;

    @property(cc.Node)
    isSucc: cc.Node = null;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, index) {

        
        let i = data.receiveRecord.indexOf(data.inviteReward[index].id);
        if(i >= 0){
            this.lab_btn.string = "已领取";
            this.btn.node.active = false;
            this.isSucc.active = true;
        }else{
            if(data.userInviteInfo.effectiveNumber >= data.inviteReward[index].friendNum && data.userInviteInfo.adNumber >= data.inviteReward[index].adNum){
                this.lab_btn.string = "领取奖励";
                this.btn.interactable = true;
            }else{
                this.lab_btn.string = "未完成";
                this.btn.interactable = false;
            }
            this.btn.node.active = true;
            this.isSucc.active = false;
        }
       
        this.lab_title.string = `邀请好友${data.inviteReward[index].friendNum}人`;
        this.lab_coin.string = `${data.inviteReward[index].reward}`;

        this.condition1.getChildByName("Degree").getComponent(cc.Label).string = `(${data.userInviteInfo.effectiveNumber}/${data.inviteReward[index].friendNum})`;
        this.condition1.getComponentInChildren(cc.ProgressBar).progress = data.userInviteInfo.effectiveNumber / data.inviteReward[index].friendNum;

        this.condition2.getChildByName("Degree").getComponent(cc.Label).string = `(${data.userInviteInfo.adNumber}/${data.inviteReward[index].adNum})`;
        this.condition2.getComponentInChildren(cc.ProgressBar).progress = data.userInviteInfo.adNumber / data.inviteReward[index].adNum;

        this.btn.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ReceivePurse, { rewardId: data.inviteReward[index].id });
        }, this)
    }
    // update (dt) {}
}
