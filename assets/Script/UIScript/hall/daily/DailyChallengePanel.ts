// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import DailyChallengePanel_Auto from "../../../AutoScripts/DailyChallengePanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import ItemDailyChallengePanel from "./ItemDailyChallengePanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class DailyChallengePanel extends UIWindow {

    view: DailyChallengePanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _dailyType = 1;
    _curData = null;
    _needNumber = 0;
    _bool = false;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        this.getDailyInfo();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
    }

    getDailyInfo() {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetDailyInfo, { type: this._dailyType });
    }

    changeNowFbId(nowFbId) {
        this._curData.nowFbId = nowFbId;
        this._bool = false;
        this.reflashList();
    }

    changeDailyType(event) {
        let index = event.node._name[event.node._name.length - 1];
        this._dailyType = index;
        this._bool = false;
        this.getDailyInfo();
    }

    GetSweepRewardCallback(data) {
        cc.log(data);
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
        this.getDailyInfo();
    }

    GetDailyInfoCallback(data) {
        cc.log(data);
        this._curData = data;

        if (this._curData.sweepInfo.todayFreeCount >= this._curData.sweepInfo.allFreeCount) {
            if (this._curData.sweepInfo.todayMoneyCount >= this._curData.sweepInfo.allMoneyCount) {
                this._needNumber = -1;
            } else {
                this._needNumber = this._curData.sweepInfo.needMoney;
            }
        } else {
            this._needNumber = 0;
        }

        let num = ((this._curData.sweepInfo.allFreeCount + this._curData.sweepInfo.allMoneyCount) - (this._curData.sweepInfo.todayFreeCount + this._curData.sweepInfo.todayMoneyCount)).toString();
        this.view.sweepCount.string = num;
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = this._curData.fbInfo.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {


        let progress = 0;//0 扫荡  1挑战  2战力  3空白  4 已通关
        if (this._curData.nowFbId == 0) {
            if (idx == 0) {
                if (this._curData.fbInfo[idx].enterPower > GameMgr.dataModalMgr.userInfo.curPower) {
                    progress = 2;
                } else {
                    progress = 1;
                }
            } else {
                progress = 3;
            }
        } else {
            if (this._curData.nowFbId == this._curData.fbInfo[idx].id) {
                progress = 0;
            }

            if (this._curData.nowFbId < this._curData.fbInfo[idx].id) {
                let num = this._curData.fbInfo[idx].id - this._curData.nowFbId;
                if (num == 1) {
                    if (this._curData.fbInfo[idx].enterPower > GameMgr.dataModalMgr.userInfo.curPower) {
                        progress = 2;
                    } else {
                        progress = 1;
                    }
                } else if (num == 2) {
                    if (this._curData.fbInfo[idx].enterPower > GameMgr.dataModalMgr.userInfo.curPower) {
                        progress = 3;
                    } else {
                        progress = 2;
                    }
                } else {
                    progress = 3;
                }
            }

            if (this._curData.nowFbId > this._curData.fbInfo[idx].id) {
                progress = 4;
            }
        }
        // if (this._curData.nowFbId == 0) {
        //     if (idx == 0) {
        //         if (this._curData.fbInfo[idx].enterPower > GameMgr.dataModalMgr.userInfo.curPower) {
        //             progress = 2;
        //         } else {
        //             progress = 1;
        //         }
        //     } else {
        //         progress = 2;
        //     }
        // } else {
        //     if (this._curData.fbInfo[idx].id == this._curData.nowFbId + 1) {
        //         if (this._curData.fbInfo[idx].enterPower > GameMgr.dataModalMgr.userInfo.curPower) {
        //             progress = 2;
        //         } else {
        //             progress = 1;
        //         }
        //     } else if (this._curData.fbInfo[idx].id > this._curData.nowFbId + 1) {
        //         progress = 2;
        //     } else {
        //         progress = 0;
        //     }
        // }

        item.getComponent(ItemDailyChallengePanel).setData(this._curData.fbInfo[idx], progress, this._needNumber);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetDailyInfo, this.GetDailyInfoCallback, this);
        EventCenter.on(GameMessageID.GetSweepReward, this.GetSweepRewardCallback, this);
        EventCenter.on("changeNowFbId", this.changeNowFbId, this);
    }

    // update (dt) {}
}
