// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TripArmyPanel_Auto from "../../../AutoScripts/TripArmyPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

enum TirpArmyType {
    ready = 0,
    start = 1,
}

const CoinType = [10, 50, 100,500,1000];

@ccclass
export default class TripArmyPanel extends UIWindow {
    view: TripArmyPanel_Auto;

    // LIFE-CYCLE CALLBACKS:
    _status = TirpArmyType.ready;
    _coinType = 1;
    _index = 1;
    onLoad() {
        SoundMgr.inst.playBGM("Sounds/pjzl");
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TripArmyGetGameInfo, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    changeMode(event) {
        let type = event.node._name[event.node._name.length - 1];
        this._coinType = Number(type) + 1;
        cc.log(this._coinType)
        this.view.startGameLabel.string = `x${CoinType[type]} 加入游戏`;
    }

    showInfo(data) {
        if (this._status == TirpArmyType.start) {
            this.view.startGame.node.active = false;
            this.view.modeOn.node.active = false;
            this.view.modeOff.node.active = false;
            this.view.modeSelect.active = false;
            this.view.attackArmy.node.active = true;
            this._index = data.nowCheckpoint;
            this.view.curIndex.position = this.view.pointNode.getChildByName("point" + data.nowCheckpoint).position;
            this.view.curIndex.active = true;
            this.view.count.string = `${data.nowNumber}人`;
            this.view.Ourstrength.string = `${data.nowNumber}人`;
        } else {

        }
    }

    move() {
        let target = this.view.pointNode.getChildByName("point" + (this._index + 1));
        if (target.position.x >= this.view.curIndex.position.x) {
            this.view.curIndex.scaleX = 0.7;
            this.view.count.node.scaleX = 1;
        } else {
            this.view.curIndex.scaleX = -0.7;
            this.view.count.node.scaleX = -1;
        }
        if (target) {
            CocosHelper.runTweenSync(this.view.curIndex, cc.tween().to(1, { position: target.position }).call(() => {
                this.view.conduct.active = true;
            }));
        }


    }

    gameReset() {
        this.view.curIndex.active = false;
        this.view.succNode.active = false;
        this.view.failNode.active = false;
        this.view.resultNode.active = false;
        this.view.attackArmy.interactable = true;
        this.view.attackArmy.node.active = false;
        this.view.startGame.node.active = true;
        this.view.modeOn.node.active = true;
    }

    TripArmyGetGameInfoCallback(data) {
        cc.log(data)
        if (data.inGame) {
            this._status = TirpArmyType.start;
            this.showInfo(data);
        }
        this.view.myCoinLabel.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
    }

    TripArmyBeginGameCallback(data) {
        cc.log(data)
        this.view.myCoinLabel.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
        this._status = TirpArmyType.start;
        this.showInfo(data);
        // this.view.curIndex.active = true;
    }

    TripArmyChoiceCallback(data) {
        this.view.conduct.active = false;

        let type = "";
        let spineNode = null;
        switch (data.eventType) {
            case 1:
                type = "劝降";
                spineNode = this.view.curIndex.getChildByName("qxAnim");
                break;
            case 2:
                type = "进攻";
                spineNode = this.view.curIndex.getChildByName("jgAnim");
                break;
            case 3:
                type = "绕过";
                spineNode = this.view.curIndex.getChildByName("rdAnim");
                break;
        }
        spineNode.active = true;
        let spine = spineNode.getComponent(sp.Skeleton);
        if (data.eventType == 1) {
            spine.setAnimation(0, "quanxiang", false);
        } else {
            spine.setAnimation(0, "animation", false);
        }
        spine.setCompleteListener(() => {
            if (data.gameStatus) {
                this.view.attackArmy.interactable = true;
                this._index = data.nextCheckpoint;
            } else {
                this._index = 1;
            }
            spineNode.active = false;
            MoveingTips.popUp(`此战役伤亡-${data.subNumber},俘虏敌人+${data.addNumber}`);
            this.view.count.string = `${data.nowNumber}人`;
            this.view.Ourstrength.string = `${data.nowNumber}人`;
            if (!data.gameStatus) {
                this.scheduleOnce(() => {
                    if (data.nowNumber > 0) {
                        if (data.reward) {
                            let node = this.view.succNode.getChildByName("reward");
                            for (let i = 0; i < node.childrenCount; ++i) {
                                if (i < data.reward.length) {
                                    let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward[i]);
                                    CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, node.children[i].getComponent(cc.Sprite));
                                    CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, node.children[i].getComponentInChildren(cc.Sprite));
                                    node.children[i].getComponentInChildren(cc.Label).string = data.reward[i].number;
                                    node.children[i].active = true;
                                } else {
                                    node.children[i].active = false;
                                }
                            }
                        }

                        this.view.succNode.active = true;
                        this.view.failNode.active = false;
                        this.view.resultNode.active = true;
                    } else {
                        this.view.succNode.active = false;
                        this.view.failNode.active = true;
                        this.view.resultNode.active = true;
                    }
                    this.view.myCoinLabel.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
                }, 2)
            }
        })

    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
        }, this)

        this.view.startGame.addClick(() => {
            cc.log("加入游戏")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TripArmyBeginGame, { type: this._coinType });
        }, this)

        this.view.attackArmy.addClick(() => {
            this.move();
            this.view.attackArmy.interactable = false;
        }, this)

        this.view.modeOn.addClick(() => {
            this.view.modeSelect.active = true;
            this.view.modeOff.node.active = true;
            this.view.modeOn.node.active = false;
        }, this)

        this.view.modeOff.addClick(() => {
            this.view.modeSelect.active = false;
            this.view.modeOff.node.active = false;
            this.view.modeOn.node.active = true;
        }, this)

        this.view.record.addClick(() => {
            FormMgr.open(UIConfig.TripArmyRecordPanel)
        }, this)

        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)

        this.view.jg.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TripArmyChoice, { eventType: 2 });
        }, this)

        this.view.qx.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TripArmyChoice, { eventType: 1 });
        }, this)

        this.view.rg.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TripArmyChoice, { eventType: 3 });
        }, this)

        this.view.end.addClick(() => {
            this.gameReset();
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.TripArmyGetGameInfo, this.TripArmyGetGameInfoCallback, this);
        EventCenter.on(GameMessageID.TripArmyBeginGame, this.TripArmyBeginGameCallback, this);
        EventCenter.on(GameMessageID.TripArmyChoice, this.TripArmyChoiceCallback, this);


    }

    // update (dt) {}
}
