// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MilitaryInfoPanel_Auto from "../../../../AutoScripts/MilitaryInfoPanel_Auto";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import FormMgr from "../../../../Manager/FormMgr";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import UIConfig from "../../../../UIConfig";
import CocosHelper from "../../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MilitaryInfoPanel extends UIWindow {

    view: MilitaryInfoPanel_Auto;

    @property([cc.SpriteFrame])
    btn_select: cc.SpriteFrame[] = new Array<cc.SpriteFrame>();


    @property(cc.Node)
    itemScrolling: cc.Node = null;
    _scrollingPool: cc.NodePool = null;

    _type = 0;
    _coin = 10;
    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this._scrollingPool = new cc.NodePool();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryInfo, { gameId: 8 });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    getMilitaryInfo(){
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetMilitaryInfo, { gameId: 8 });
    }

    changeType(event) {
        this._type = event.node._name[event.node._name.length - 1];
    }

    changeCoin(event, data) {
        this._coin = data;
        this.view.forecastLabel.string = `x${this._coin} 预测`;
    }

    showMybetInfo() {
        for (let i = 0; i < this.view.betNode.childrenCount; ++i) {
            let coinLabel = this.view.betNode.children[i].getChildByName("coin").getComponentInChildren(cc.Label);
            if (this._curData.myBetInfo && this._curData.myBetInfo[i]) {
                coinLabel.string = `x${this._curData.myBetInfo[i]}`;
            } else {
                coinLabel.string = `x0`;
            }
        }
    }

    async showBoxAnim(data, mySettleInfo) {
        FormMgr.close(UIConfig.MilitaryInfoResultTips);
        let spine = this.view.box.getComponent(sp.Skeleton);
        spine.setCompleteListener(async () => {
            await this.showResult(data, mySettleInfo);
            spine.setCompleteListener(() => { });
            spine.setAnimation(0, "daiji", false);
        })
        spine.setAnimation(0, "baoxiang", false);
    }

    async showResult(gameResult, mySettleInfo) {
        for (let i = 0; i < this.view.result.childrenCount; ++i) {
            this.view.result.children[i].active = false;
        }
        this.view.resultNode.active = true;
        for (let i = 0; i < this.view.result.childrenCount; ++i) {
            await CocosHelper.sleepSync(0.5);
            this.view.result.children[i].active = true;
            let spine = this.view.result.children[i].getComponent(sp.Skeleton);
            spine.timeScale = 0.75;
            if (gameResult[i]) {
                spine.setAnimation(0, `juanzhou1`, false);
            } else {
                spine.setAnimation(0, `juanzhou2`, false);
            }
            spine.setCompleteListener(async () => {
                if (i == gameResult.length - 1) {
                    this.scheduleOnce(() => {
                        this.view.resultNode.active = false;
                        if (mySettleInfo) {
                            FormMgr.open(UIConfig.MilitaryInfoResultTips, mySettleInfo);
                        }
                    }, 1)
                }
            })
        }
    }

    GetMilitaryInfoCallback(data) {
        this._curData = data;
        this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
        this.showMybetInfo();
        this.unschedule(this.refreshTime);
        this.schedule(this.refreshTime, 1)
    }

    MilitaryForecastCallback(data) {
        this._curData.myBetInfo = data.myBetInfo;
        this.showMybetInfo();
    }

    updateSgStatusCallback(data) {
        if (data.status != 2) {
            this.view.time.string = "";
        } else {
            this.GetMilitaryInfoCallback(data);
        }

        if (data.status == 3) {
            this.showBoxAnim(data.gameResult, data.mySettleInfo);
        }
    }

    updateSgInfoCallback(data){
        if(data.headImgUrl){
            this.getitemScrollingNode(data);
        }
    }

    userXianShiChangeCallback(){
        this.view.myCoin.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetMilitaryInfo, this.GetMilitaryInfoCallback, this);
        EventCenter.on(GameMessageID.MilitaryForecast, this.MilitaryForecastCallback, this);
        EventCenter.on(GameMessageID.updateSgStatus, this.updateSgStatusCallback, this);
        EventCenter.on(GameMessageID.updateSgInfo, this.updateSgInfoCallback, this);
        EventCenter.on("userXianShiChange", this.userXianShiChangeCallback, this);
        EventCenter.on(GameMessageID.SOCKET_RECONNCETION, this.getMilitaryInfo, this);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.forecast.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.MilitaryForecast, { gameId: 8, betAmount: this._coin, bet: this._type });
        }, this)

        this.view.record.addClick(() => {
            FormMgr.open(UIConfig.MilitaryRecordPanel)
        }, this)

        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)

        this.view.select.addClick(() => {
            this.view.selectNode.active = !this.view.selectNode.active;
            if (this.view.selectNode.active) {
                this.view.select.node.getComponent(cc.Sprite).spriteFrame = this.btn_select[1];
            } else {
                this.view.select.node.getComponent(cc.Sprite).spriteFrame = this.btn_select[0];
            }
        }, this)

    }



    refreshTime() {
        let curTime = CocosHelper.getCurrentTime();
        if (!this._curData.endTime) {
            this._curData.endTime = 0;
        }
        let lastTime = Math.floor((this._curData.endTime - curTime) / 1000);
        if (lastTime > 0) {
            this.view.time.string = "倒计时：" + CocosHelper.formatTimeForSecond(lastTime);
        }
        else {
            this.unschedule(this.refreshTime);
            this.view.time.string = "";
        }
    }

    getitemScrollingNode(data) {
        let node = null;
        if (this._scrollingPool.size() > 0) {
            node = this._scrollingPool.get();
        } else {
            node = cc.instantiate(this.itemScrolling);
        }
        this.view.scrolling.addChild(node);
        CocosHelper.loadImage(data.headImgUrl, node.getChildByName("headmask").getChildByName("headbg").getComponentInChildren(cc.Sprite));
        node.getComponentInChildren(cc.Label).string = data.name;
        let initPos = cc.v2(500, Math.random() * (this.view.scrolling.height + 1) - (this.view.scrolling.height / 2));
        let speed = Math.random() * (8 - 5 + 1) + 5;
        node.position = initPos;
        node.active = true;
        CocosHelper.runTweenSync(node, cc.tween().to(speed, { x: -500 }).call(() => {
            node.active = false;
            this.removeItemScrollingNode(node);
        }))

    }
    removeItemScrollingNode(np: cc.Node) {
        this._scrollingPool.put(np);
    }

    // update (dt) {}
}
