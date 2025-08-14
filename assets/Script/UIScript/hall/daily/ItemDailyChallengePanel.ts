// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { AdSetMgr, AdSetType } from "../../../AdSet/AdSetMgr";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { CombatType } from "../combat/CombatPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemDailyChallengePanel extends cc.Component {

    @property(cc.Label)
    lab_title: cc.Label = null;

    @property(cc.Label)
    lab_sweep: cc.Label = null;

    @property(cc.Label)
    lab_power: cc.Label = null;

    @property(cc.Node)
    rewards: cc.Node = null;

    @property(ButtonPlus)
    btn_challenge: ButtonPlus = null;

    @property(ButtonPlus)
    btn_sweep: ButtonPlus = null;

    @property(cc.Node)
    cleared: cc.Node = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, progress, sweepMoney) {
        this.lab_title.string = data.lv;
        this.btn_challenge.node.active = false;
        this.btn_sweep.node.active = false;
        this.lab_power.node.active = false;
        this.cleared.active = false;
        for (let i = 0; i < this.rewards.childrenCount; ++i) {
            if (i < data.reward.length) {
                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.rewards.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.rewards.children[i].getComponentInChildren(cc.Sprite));
                this.rewards.children[i].getComponentInChildren(cc.Label).string = data.reward[i].number;
                switch (progress) {
                    case 0:
                        this.btn_sweep.node.active = true;
                        if (sweepMoney == 0) {
                            this.lab_sweep.string = "免费扫荡";
                            CocosHelper.setAdIconOrGoldIcon(true, this.btn_sweep.node.getComponentInChildren(cc.Sprite));
                            this.btn_sweep.addClick(() => {
                                // AdMgr.ShowRewardVideo(AdType.DailyChallengeSweep, () => {
                                //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetSweepReward, { fbId: data.id });
                                // })
                                if(GameMgr.dataModalMgr.userInfo.vip2){
                                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetSweepReward, { fbId: data.id });
                                }else{
                                    GameMgr.AdSetMgr.showReward(AdSetType.dailySweep, { fbId: data.id });
                                }
                            }, this)

                        } else if (sweepMoney > 0) {
                            this.lab_sweep.string = `x${sweepMoney} 扫荡`;
                            CocosHelper.setAdIconOrGoldIcon(false, this.btn_sweep.node.getComponentInChildren(cc.Sprite));
                            this.btn_sweep.addClick(() => {
                                GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetSweepReward, { fbId: data.id });
                            }, this)
                        } else {
                            this.btn_sweep.node.active = false;
                        }

                        break;
                    case 1:
                        this.btn_challenge.node.active = true;
                        this.btn_challenge.addClick(() => {
                            if (GameMgr.dataModalMgr.userInfo.curPower >= data.enterPower) {
                                FormMgr.open(UIConfig.CombatPanel, { combatType: CombatType.daily, fbId: data.id })
                            }
                            else {
                                MoveingTips.popUp("战力要求:" + data.enterPower)
                            }
                        }, this)
                        break;
                    case 2:
                        this.lab_power.string = "战力要求:" + data.enterPower;
                        this.lab_power.node.active = true;
                        break;
                    case 3:
                        this.btn_sweep.node.active = false;
                        this.btn_challenge.node.active = false;
                        this.lab_power.node.active = false;
                        break;
                    case 4:
                        this.cleared.active = true;
                        break;
                    default:
                        break;
                }
                this.rewards.children[i].getComponent(ButtonPlus).addClick(() => {
                    FormMgr.open(UIConfig.ItemInfo, {
                        id: data.reward[i].id,
                        type: data.reward[i].type,
                        onlyShow: true,
                    })
                }, this)
                this.rewards.children[i].active = true;
            } else {
                this.rewards.children[i].active = false;
            }
        }
    }

    // update (dt) {}
}
