// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TravelWorldInfoPanel_Auto from "../../../AutoScripts/TravelWorldInfoPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TravelWorldInfoPanel extends UIWindow {

    view: TravelWorldInfoPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    @property([cc.SpriteFrame])
    DiceSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(6);

    @property([cc.SpriteFrame])
    BoxSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    _curPoint = 0;
    _tarPoint = 0;
    _curData = null;
    _rewardData = null;
    _type = 0;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    public onShow(params: any): void {
        this._curData = params.data;
        this._type = params.type;
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
        this.showRoleInfo();
        this.showBox();
        this.showDiceNumber();
        this.showTravelInfo();
    }

    refreshTime() {
        let curTime = CocosHelper.getCurrentTime();
        this.refreshStamine(curTime);
        let lastTime = Math.floor((this._curData.wanderInfo.dieTime - curTime) / 1000);
        if (lastTime > 0) {
            this.view.time.string = "游历倒计时:" + CocosHelper.rankGetLastTime(lastTime);
            this.view.timeProgress.progress = 1 - (lastTime / ((this._curData.wanderInfo.dieTime - this._curData.wanderInfo.createTime) / 1000));
            this.view.progressSp.position = cc.v3(this.view.timeProgress.node.children[0].width, 10);
        }
        else {
            this.unschedule(this.refreshTime);
            this.view.time.string = "";
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTravelWorldInfo, { type: this._type });
        }
    }

    refreshStamine(curTime) {
        if (curTime >= this._curData.wanderInfo.nextPlTime) {
            this._curData.wanderInfo.pl = this._curData.wanderInfo.pl - this._curData.wanderInfo.plCost < 0 ? 0 : this._curData.wanderInfo.pl - this._curData.wanderInfo.plCost;
            this._curData.wanderInfo.nextPlTime += 60000;
            this.showStamineInfo();
        }
    }



    showRoleInfo() {
        let target = this.view.point.getChildByName("toggle" + this._curData.userDafuwengIndex);
        this.view.role.position = target.position;
        this._curPoint = Number(this._curData.userDafuwengIndex);
        target.getComponent(cc.Toggle).isChecked = true;
    }

    showStamineInfo() {
        this.view.stamine.string = `坐骑体力:${this._curData.wanderInfo.pl}/${this._curData.wanderInfo.maxPl}`;
        let progress = this._curData.wanderInfo.pl / this._curData.wanderInfo.maxPl;
        this.view.staminaProgress.progress = progress;
        if (progress <= 0.33) {
            this.view.staminaProgress.node.children[0].color = cc.color(255, 0, 0);
        }
        if (progress > 0.33 && progress < 0.66) {
            this.view.staminaProgress.node.children[0].color = cc.color(255, 125, 0);
        }
        if (progress >= 0.66) {
            this.view.staminaProgress.node.children[0].color = cc.color(0, 255, 0);
        }
        // this.view.staminaEffect.position = cc.v3(this.view.staminaProgress.node.children[0].width - 28, -30.5);
        this.view.feeding.node.active = true;
    }

    async showHorseSp() {
        let info = GameMgr.dataModalMgr.getHorseTableByIndex(this._curData.wanderInfo.petId);
        await CocosHelper.setHorseSP(`Horse/${info.pic}/${info.pic}`, this.view.progressSp.getComponent(sp.Skeleton));
        this.view.progressSp.getComponent(sp.Skeleton).setAnimation(0, "run", true);
    }

    showTravelInfo() {
        this.unschedule(this.refreshTime);
        if (this._curData.wanderInfo) {
            this.view.travel.node.active = false;
            let curTime = CocosHelper.getCurrentTime();
            let lastTime = Math.floor((this._curData.wanderInfo.dieTime - curTime) / 1000);
            this.view.time.string = "游历倒计时:" + CocosHelper.rankGetLastTime(lastTime);
            this.view.timeProgress.progress = 1 - (lastTime / ((this._curData.wanderInfo.dieTime - this._curData.wanderInfo.createTime) / 1000));
            this.view.progressSp.position = cc.v3(this.view.timeProgress.node.children[0].width, 10);
            this.schedule(this.refreshTime, 1)
            this.showHorseSp();
            this.showStamineInfo();
            this.view.travelInfo.active = true;
        } else {
            this.view.travel.node.active = true;
            this.view.travelInfo.active = false;
        }
    }

    roleMoveAnimation() {
        let spine = this.view.role.getComponent(sp.Skeleton);
        if (this._curPoint != this._tarPoint) {
            this._curPoint++;
            if (this._curPoint >= this.view.point.childrenCount - 1) {
                this._curPoint = 0;
            }
            let target = this.view.point.getChildByName("toggle" + this._curPoint);
            spine.setAnimation(0, "run", true);
            if (target.position.x >= this.view.role.position.x) {
                this.view.role.scaleX = 0.3;
            } else {
                this.view.role.scaleX = -0.3;
            }
            CocosHelper.runTweenSync(this.view.role, cc.tween().to(0.3, { position: target.position }).call(() => {
                target.getComponent(cc.Toggle).isChecked = true;
                this.roleMoveAnimation();
            }))
        } else {
            this.view.dice.interactable = true;
            spine.setAnimation(0, "idle", true);
            if (Object.keys(this._rewardData).length > 0) {
                FormMgr.open(UIConfig.GetRewardsTips, this._rewardData);
                this._rewardData = null;
            }
        }
    }

    playDiceAnimation(num) {
        //贝塞尔曲线
        this.view.dice.interactable = false;
        CocosHelper.runRepeatTweenSync(this.view.diceAnim.node, -1, cc.tween().to(0.1, { angle: 360 }).to(0.1, { angle: 0 }))
        this.view.diceAnim.spriteFrame = this.DiceSpriteFrame[num - 1];
        CocosHelper.runTweenSync(this.view.diceAnim.node, cc.tween().bezierTo(0.2, cc.v2(0, 50), cc.v2(-100, 550), cc.v2(-270, 200)).call(() => {
            CocosHelper.stopTween(this.view.diceAnim.node);
            CocosHelper.runTweenSync(this.view.diceAnim.node, cc.tween().to(1, { opacity: 0 }).call(() => {
                this.setTargetPoint(num);
                this.roleMoveAnimation();
                this.view.diceAnim.node.position = cc.v3(280, -370);
                this.view.diceAnim.node.opacity = 255;
            }))
        }))
    }

    setTargetPoint(num) {
        this._tarPoint = this._curPoint + num;
        if (this._tarPoint >= this.view.point.childrenCount - 1) {
            this._tarPoint -= (this.view.point.childrenCount - 1)
        }
    }

    showBox() {
        Object.keys(this._curData.dafuwengInfo).forEach(key => {
            let node = this.view.point.getChildByName("toggle" + key);
            node.getChildByName("boxSprite").getComponent(cc.Sprite).spriteFrame = this.BoxSpriteFrame[this._curData.dafuwengInfo[key] - 1];
            // if (this._curData.dafuwengInfo[key] == 1) {
            //     node.getChildByName("boxSprite").getComponent(cc.Sprite).spriteFrame = this.BoxSpriteFrame[0];
            // } else {
            //     node.getChildByName("boxSprite").getComponent(cc.Sprite).spriteFrame = this.BoxSpriteFrame[1];
            // }
            node.getChildByName("boxSprite").active = true;
        })
    }

    showDiceNumber() {
        let count = GameMgr.dataModalMgr.userInfo.getItemCount(523);
        this.view.diceNumber.string = count;
        if (count <= 0) {
            this.view.dice.interactable = false;
        } else {
            this.view.dice.interactable = true;
        }
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.bag.addClick(() => {
            FormMgr.open(UIConfig.TravelBagPanel, this._type);
        }, this)

        this.view.dice.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.Dice, { type: this._type });
        }, this)

        this.view.feeding.addClick(() => {
            FormMgr.open(UIConfig.AddStrengthPanel, { horseId: this._curData.wanderInfo.petId, type: this._type })
        }, this)

        this.view.travel.addClick(() => {
            FormMgr.open(UIConfig.TravelWorldReadyPanel, this._type)
        }, this)
    }

    GoTravelCallback(data) {
        this._curData = data;
        this.showTravelInfo();
    }

    GetTravelWorldInfoCallback(data) {
        this._curData = data;
        this.showTravelInfo();
    }

    AddStrengthCallback(data) {
        this._curData = data;
        this.showTravelInfo();
    }

    DiceCallback(data) {
        cc.log(data);
        this._rewardData = data.reward;
        this.showDiceNumber();
        this.playDiceAnimation(data.number);
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GoTravel, this.GoTravelCallback, this);
        EventCenter.on(GameMessageID.GetTravelWorldInfo, this.GetTravelWorldInfoCallback, this);
        EventCenter.on(GameMessageID.AddStrength, this.AddStrengthCallback, this);
        EventCenter.on(GameMessageID.Dice, this.DiceCallback, this);
    }

    // update (dt) {}
}
