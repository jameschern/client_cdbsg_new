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
export default class ItemMission extends cc.Component {



    @property([cc.SpriteFrame])
    missionStar: cc.SpriteFrame[] = new Array<cc.SpriteFrame>();

    @property(cc.Label)
    lab_time: cc.Label = null;

    @property(cc.Label)
    lab_missionName: cc.Label = null;

    @property(cc.Label)
    lab_rewardNum: cc.Label = null;

    @property(cc.Label)
    lab_dispatch: cc.Label = null;

    @property(cc.Sprite)
    spr_rewardQuality: cc.Sprite = null;

    @property(cc.Sprite)
    spr_rewardImg: cc.Sprite = null;

    @property(cc.Sprite)
    spr_missionStar: cc.Sprite = null;

    @property(ButtonPlus)
    btn_dispatch: ButtonPlus = null;

    @property(ButtonPlus)
    btn_reward: ButtonPlus = null;

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}
    _endTime = 0;
    start() {

    }

    refreshTime() {
        let curTime = CocosHelper.getCurrentTime();
        let lastTime = Math.floor((this._endTime - curTime) / 1000);
        if (lastTime > 0) {
            this.btn_dispatch.node.active = true;
            this.lab_dispatch.string = "进行中";
            this.lab_time.string = "倒计时：" + CocosHelper.formatTimeForSecond(lastTime);

        }
        else {
            this.btn_dispatch.node.active = false;
            this.btn_reward.node.active = true;
            this.unschedule(this.refreshTime);
            this.lab_time.string = "";
        }
        this.btn_dispatch.interactable = false;
    }

    setData(data, disCards) {
        this.unschedule(this.refreshTime);
        this.lab_dispatch.string = "派遣";
        this.btn_dispatch.interactable = true;
        this.btn_dispatch.node.active = false;
        this.btn_reward.node.active = false;
        this.spr_missionStar.spriteFrame = this.missionStar[data.star - 2];
        this.lab_missionName.string = data.title;
        this.lab_time.string = `任务时长:${data.needTime}小时`;
        this.lab_rewardNum.string = data.reward[0].number;
        //设置道具图标
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward[0]);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.spr_rewardQuality);
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.spr_rewardImg);
        this.lab_rewardNum.string = data.reward[0].number;

        if (data.endTime) {
            this._endTime = data.endTime;
            this.refreshTime();
            this.schedule(this.refreshTime, 1)
        } else {
            this.btn_dispatch.node.active = true;
        }

        this.btn_dispatch.addClick(() => {
            FormMgr.open(UIConfig.MissionDispatch, { mission: data, disCards: disCards });
        }, this)

        this.btn_reward.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionReceive, { id: data.dispatchId });
        }, this)
    }

    // update (dt) {}
}
