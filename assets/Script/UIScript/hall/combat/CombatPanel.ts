// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import CombatPanel_Auto from "../../../AutoScripts/CombatPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import NoviceGuideMgr from "../../../Manager/NoviceGuideMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import ItemRole from "../role/ItemRole";
import SelectRoleUp from "./SelectRoleUp";

const { ccclass, property } = cc._decorator;

export enum RoleSelectStatus {
    Deploy = 1,
    DownArray = 2,
    Max = 3,
    other = 4,
}

enum RoleAnimType {
    idle = "Stand",   //站立
    hit = "Behit", //受击
    attack = "Skill_1",//攻击
    skill = "Skill_2",  //技能2
    Evasion = "evasion",//闪避
    die = "die",//死亡
}

enum BuffType {
    zhiliao = 0,
    zhongdu = 1,
    zhongshang = 2,
    hunmi = 3,
    zhuoshao = 4,
    mianyi = 5,
    shalu = 6,
    zhiliaoonce = 7,
}

enum FightDamStatus {
    baoji = "暴击",
    zhongdu = "中毒",
    zhongshang = "重伤",
    xuanyun = "眩晕",
    zhuoshao = "灼烧",
    mianyi = "防御提升",
    shalu = "战力提升",
    zhuiji = "连击",
    xixue = "吸血",
    zhiliao = "治疗",
    liuxue = "流血",
    shanbi = "闪避",
}

export enum CombatType {
    zhuxian = 1,
    pvp = 2,
    tower = 3,
    daily = 4,
}

enum CombatStatus {
    ready = 0,
    start = 1,
    end = 2,
}

enum CombatActionType {
    round = "round",
    attack = "attack",
    skill = "skill",
    result = "result",
}

@ccclass
export default class CombatPanel extends UIWindow {

    view: CombatPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    @property(ListUtil)
    listView: ListUtil = null;

    @property([cc.SpriteFrame])
    FactionsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    @property([cc.SpriteFrame])
    combatBgsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    @property([cc.SpriteFrame])
    allNumberBgsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    @property([cc.Font])
    fightFonts: cc.Font[] = Array<cc.Font>();

    @property(cc.Node)
    damNumber: cc.Node = null;
    _damNumberPool: cc.NodePool = null;

    _curData = null;
    _combatStatus = CombatStatus.ready;

    _animTimeScale = 1;

    _deployRoleId = [0, 0, 0, 0, 0];
    _deployRoleCardId = [0, 0, 0, 0, 0];
    _curVacancy = 0;

    _combatData = null;
    _combatRoundIndex = -1;
    _combatType = 0;
    _opponentId = 0;
    _fbId = 0;
    _zIndex = 1;
    _dragRoleCurIndex = 0;
    _dragRolelv = 0;
    // _combatActionIndex = 0;

    // @property([cc.Node])
    // fightNodePos: cc.Node[] = Array<cc.Node>();
    onLoad() {
        SoundMgr.inst.playBGM("Sounds/combat");
        this.initNetEvents();
        this.bindBtnEvents();
        this._damNumberPool = new cc.NodePool();
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
    }

    _onTouchStart(touchEvent) {
        if (this._combatStatus != CombatStatus.ready) {
            return;
        }

        let location = touchEvent.getLocation();
        let pos = this.node.parent.convertToNodeSpaceAR(location); // 确定位置

        for (let i = 0; i < this.view.readyRolesNode.childrenCount; ++i) {
            let rect = this.view.readyRolesNode.children[i].getBoundingBox();
            if (rect.contains(pos)) {
                if (i > 4) {
                    this._dragRoleCurIndex = -1;
                    return;
                }
                let index = this._deployRoleId[i];
                if (index == 0) {
                    this._dragRoleCurIndex = -1;
                    return;
                }
                this._dragRoleCurIndex = i;
                let skeletonData = this.view.readyRolesNode.children[i].getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData;
                this.view.dragRoleNode.getComponent(sp.Skeleton).enabled = true;
                this.view.dragRoleNode.getComponent(sp.Skeleton).skeletonData = skeletonData;
                this.view.dragRoleNode.position = pos;
                this.view.readyRolesNode.children[i].getChildByName("rolePic").getComponent(sp.Skeleton).enabled = false;
                // this.view.readyRolesNode.children[i].getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = null;
            }
        }
    }

    _onTouchMove(touchEvent) {
        if (this._combatStatus != CombatStatus.ready) {
            return;
        }
        let location = touchEvent.getLocation();
        let pos = this.node.parent.convertToNodeSpaceAR(location); // 确定位置
        this.view.dragRoleNode.position = pos;
    }

    _onTouchEnd(touchEvent) {
        let bool = false;
        if (this._combatStatus != CombatStatus.ready || this._dragRoleCurIndex == -1) {
            return;
        }
        let location = touchEvent.getLocation();
        let pos = this.node.parent.convertToNodeSpaceAR(location); // 确定位置
        for (let i = 0; i < this.view.readyRolesNode.childrenCount; ++i) {
            let rect = this.view.readyRolesNode.children[i].getBoundingBox();
            if (i <= 4) {
                if (rect.contains(pos)) {
                    if (i == this._dragRoleCurIndex) {
                        bool = false;
                    } else {
                        this.switchRoles(i);
                        bool = true;
                    }

                }
            }
        }
        let skeletonData = this.view.dragRoleNode.getComponent(sp.Skeleton).skeletonData;
        if (!bool) {
            this.view.readyRolesNode.children[this._dragRoleCurIndex].getChildByName("rolePic").getComponent(sp.Skeleton).enabled = true;
            // this.view.readyRolesNode.children[this._dragRoleCurIndex].getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = skeletonData;
        }
        this.view.dragRoleNode.getComponent(sp.Skeleton).enabled = false;
        this.view.dragRoleNode.getComponent(sp.Skeleton).skeletonData = null;
    }

    switchRoles(i) {
        let index = this._deployRoleId[i];
        if (index == 0) {

            let data = this.getReadyRoleInfo(this._dragRoleCurIndex);

            this.showRoleInfo(data, i + 1);
            this._deployRoleId[i] = data.id;
            this._deployRoleCardId[i] = data.cardId;


            this.clearRoleInfo(this._dragRoleCurIndex + 1);
            this._deployRoleId[this._dragRoleCurIndex] = 0;
            this._deployRoleCardId[this._dragRoleCurIndex] = 0

        } else {
            // let 

            let curData = this.getReadyRoleInfo(this._dragRoleCurIndex);
            let tarData = this.getReadyRoleInfo(i);

            this.showRoleInfo(curData, i + 1);
            this._deployRoleId[i] = curData.id;
            this._deployRoleCardId[i] = curData.cardId;

            this.showRoleInfo(tarData, this._dragRoleCurIndex + 1);
            this._deployRoleId[this._dragRoleCurIndex] = tarData.id;
            this._deployRoleCardId[this._dragRoleCurIndex] = tarData.cardId;

        }
    }

    getReadyRoleInfo(index) {
        let data = { id: 0, cardId: 0, lv: 0 };
        let node = this.view.readyRolesNode.getChildByName("role" + (index + 1));
        let lv = node.getChildByName("rolePic").getChildByName("info").getComponentInChildren(cc.Label).string;
        lv = lv.slice(0, lv.length - 1);
        data.lv = Number(lv);
        data.id = this._deployRoleId[index];
        data.cardId = this._deployRoleCardId[index];
        return data;
    }

    public onShow(params: any): void {
        this._combatType = params.combatType;
        switch (this._combatType) {
            case CombatType.zhuxian:
                //如果是挑战关卡
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.challenge, { type: this._combatType });
                break;
            case CombatType.pvp:
                this._opponentId = params.opponentId;
                cc.log(params)
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.challenge, { type: this._combatType, opponentId: this._opponentId });
                break;
            case CombatType.tower:
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.challenge, { type: this._combatType });
                break;
            case CombatType.daily:
                this._fbId = params.fbId;
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.challenge, { type: this._combatType, fbId: params.fbId });
                break;
        }
    }

    public onHide(): void {
    }

    start() {
        if (this._combatType >= this.combatBgsSpriteFrame.length) {
            this.view.bg.spriteFrame = this.combatBgsSpriteFrame[0];
        } else {
            this.view.bg.spriteFrame = this.combatBgsSpriteFrame[this._combatType];
        }
        this.view.myNameLabel.string = GameMgr.dataModalMgr.userInfo.userName;

        //获取配置表信息 如果是挑战关卡
        if (this._combatType == CombatType.zhuxian) {
            // let table = GameMgr.dataModalMgr.getCheckPointTableById(GameMgr.dataModalMgr.userInfo.checkpointInfo);
            this.view.targetNameLabel.string = `${GameMgr.dataModalMgr.userInfo.checkpointInfo.name}-${GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint2}`
        }
        if (this._combatType == CombatType.pvp) {
            this.view.targetNameLabel.string = `演武场`;
        }

        if (this._combatType == CombatType.tower) {
            this.view.targetNameLabel.string = `试炼之塔`;
        }

        if (this._combatType == CombatType.daily) {
            this.view.targetNameLabel.string = `日常副本`;
        }

        this.changeCombatStatus();
    }

    changeCombatStatus() {
        if (this._combatStatus == CombatStatus.ready) {
            this.view.ReadyNode.active = true;
            this.view.FightNode.active = false;
            this.view.round.active = false;
            this.view.accelerate.node.active = false;
            this.view.skip.node.active = false;
            this.view.btnsNode.active = false;
            this.reflashList();
        }
        if (this._combatStatus == CombatStatus.start) {
            this.view.ReadyNode.active = false;
            this.view.FightNode.active = true;
            this.view.round.active = true;
            if (GameMgr.dataModalMgr.userInfo.vip1) {
                this.view.accelerate.node.active = true;
            }
            if (GameMgr.dataModalMgr.userInfo.vip2) {
                this.view.skip.node.active = true;
            }
            this.view.btnsNode.active = true;
            this._animTimeScale = CocosHelper.getStorage("animScale") ? CocosHelper.getStorage("animScale") : 1;
            if (this._animTimeScale == 2) {
                this.view.accelerate.node.getChildByName("anim").active = true;
            }
        }
        if (this._combatStatus == CombatStatus.end) {

        }
    }

    //获取当前上阵卡牌
    getDeployRole() {
        return this._deployRoleId;
    }

    //检查空位
    checkVacancy(data) {

        let indexId = this._deployRoleId.indexOf(data.id);
        let indexCardId = this._deployRoleCardId.indexOf(data.cardId);

        if (indexId != -1) {
            this._curVacancy = indexId;
            return RoleSelectStatus.DownArray;
        } else {
            if (indexCardId != -1) {
                MoveingTips.popUp("无法上阵相同武将");
                return RoleSelectStatus.other;
            }
        }
        for (let i = 0; i < this._deployRoleId.length; ++i) {
            if (!this._deployRoleId[i]) {
                this._curVacancy = i;
                return RoleSelectStatus.Deploy;
            }
        }
        this._curVacancy = 0;
        return RoleSelectStatus.Max;
    }

    //全部下阵
    allDownArray() {
        for (let i = 0; i < this._deployRoleId.length; ++i) {
            if (this._deployRoleId[i]) {
                // let roleNode = this.view.readyRolesNode.getChildByName(`role${i + 1}`);
                // let info = roleNode.getChildByName("rolePic").getChildByName("info");
                // roleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = false;
                // roleNode.getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = null;
                // info.getChildByName("factionsImg").getComponent(cc.Sprite).spriteFrame = null;
                // info.getChildByName("lvLabel").getComponent(cc.Label).string = ``;
                // info.active = false;
                this.clearRoleInfo(i + 1);
                this._deployRoleId[i] = 0;
                this._deployRoleCardId[i] = 0;
            }
        }
        let content = this.listView.getComponent(cc.ScrollView).content;
        for (let i = 0; i < content.childrenCount; ++i) {
            content.children[i].getComponent(SelectRoleUp).allDownArray();
        }
        this._curVacancy = 0;
    }
    //显示我方战斗力
    showPower() {
        let power = 0;
        for (let i = 0; i < this._deployRoleId.length; ++i) {
            if (this._deployRoleId[i] == 0) {
                continue;
            }
            let cardInfo = GameMgr.dataModalMgr.userInfo.getRoleCardInfoById(this._deployRoleId[i]);
            if (!cardInfo) {
                cc.error("读取卡牌信息失败");
                continue;
            }
            power += cardInfo.power;
        }
        this.view.redPowerLabel.string = power.toString();
    }

    //展示角色信息
    showRoleInfo(data, index) {
        let readyRoleNode = this.view.readyRolesNode.getChildByName(`role${index}`);
        let fightRoleNode = this.view.fightRolesNode.getChildByName(`role${index}`);
        let info = readyRoleNode.getChildByName("rolePic").getChildByName("info");
        if (data.cardId == 0) {

            readyRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = false;
            readyRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = null;
            info.getChildByName("factionsImg").getComponent(cc.Sprite).spriteFrame = null;
            info.getChildByName("lvLabel").getComponent(cc.Label).string = ``;
            info.active = false;
            fightRoleNode.getComponent(cc.Sprite).enabled = false;
            fightRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = false;
            fightRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = null;
            fightRoleNode.getChildByName("rolePic").getChildByName("info").getChildByName("lv").getComponent(cc.Label).string = "";
        } else {
            let tableConfig = GameMgr.dataModalMgr.getCardInfoById(data.cardId);
            readyRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = true;
            CocosHelper.setRoleSP(`Role/${tableConfig.pic}/${tableConfig.pic}`, readyRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton));
            info.getChildByName("factionsImg").getComponent(cc.Sprite).spriteFrame = this.FactionsSpriteFrame[tableConfig.factions - 1];
            info.getChildByName("lvLabel").getComponent(cc.Label).string = `${data.lv}级`;
            info.active = true;
            fightRoleNode.getComponent(cc.Sprite).enabled = true;
            fightRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = true;
            CocosHelper.setRoleSP(`Role/${tableConfig.pic}/${tableConfig.pic}`, fightRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton));
            fightRoleNode.getChildByName("rolePic").getChildByName("info").getChildByName("lv").getComponent(cc.Label).string = data.lv;
        }
    }
    //清空角色信息
    clearRoleInfo(index) {
        let readyRoleNode = this.view.readyRolesNode.getChildByName(`role${index}`);
        let fightRoleNode = this.view.fightRolesNode.getChildByName(`role${index}`);
        let info = readyRoleNode.getChildByName("rolePic").getChildByName("info");
        readyRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = false;
        readyRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = null;
        info.getChildByName("factionsImg").getComponent(cc.Sprite).spriteFrame = null;
        info.getChildByName("lvLabel").getComponent(cc.Label).string = ``;
        info.active = false;
        fightRoleNode.getComponent(cc.Sprite).enabled = false;
        fightRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).enabled = false;
        fightRoleNode.getChildByName("rolePic").getComponent(sp.Skeleton).skeletonData = null;
        fightRoleNode.getChildByName("rolePic").getChildByName("info").getChildByName("lv").getComponent(cc.Label).string = "";
    }


    showTargetInfo(data) {
        // cc.log("展示敌人信息")
        let index = 6;
        for (let i = 0; i < data.length; ++i) {
            this.showRoleInfo(data[i], i + index);
        }
    }

    //角色上阵
    roleDeploy(data) {
        this.showRoleInfo(data, this._curVacancy + 1);
        this._deployRoleId[this._curVacancy] = data.id;
        this._deployRoleCardId[this._curVacancy] = data.cardId;
        this.showPower();
    }

    //角色下阵
    roleDownArray() {
        this.clearRoleInfo(this._curVacancy + 1);
        this._deployRoleId[this._curVacancy] = 0;
        this._deployRoleCardId[this._curVacancy] = 0
        this.showPower();
    }

    //上阵
    selectRole(data) {
        let status = this.checkVacancy(data);
        if (status == RoleSelectStatus.Max) {
            MoveingTips.popUp("当前队伍人数已满");
            return status;
        }
        if (status == RoleSelectStatus.DownArray) {
            this.roleDownArray();
        }
        if (status == RoleSelectStatus.Deploy) {
            this.roleDeploy(data);
        }
        return status;
    }

    //开始战斗
    startFight() {
        let count = 0;
        for (let i = 0; i < this._deployRoleId.length; ++i) {
            if (this._deployRoleId[i] == 0) {
                count++;
            }
        }
        if (count == 5) {
            MoveingTips.popUp("当前没有上阵武将");
            return;
        }

        switch (this._combatType) {
            case CombatType.zhuxian:
                //如果是挑战关卡
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.Battle, { type: this._combatType, cardIdList: this._deployRoleId, });
                break;
            case CombatType.pvp:
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.Battle, { cardIdList: this._deployRoleId, type: this._combatType, opponentId: this._opponentId });
                break;
            case CombatType.tower:
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.Battle, { cardIdList: this._deployRoleId, type: this._combatType });
                break;
            case CombatType.daily:
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.Battle, { cardIdList: this._deployRoleId, type: this._combatType, fbId: this._fbId });
                break;
        }
    }

    initRoleStatus(index, hp, mp) {
        let fightRoleNode = this.view.fightRolesNode.getChildByName(`role${index}`);
        let info = fightRoleNode.getChildByName("rolePic").getChildByName("info");
        let hpNode = info.getChildByName("hp")
        hpNode.getComponent(cc.ProgressBar).progress = hp;
        hpNode.getChildByName("limit").width = hpNode.getChildByName("bar").width;
        info.getChildByName("mp").getComponent(cc.ProgressBar).progress = mp;
        this.showOrHideRoleInfo(info);
    }

    showOrHideRoleInfo(info) {
        info.opacity = (info.opacity == 255) ? 0 : 255;
    }

    ChallengeCallback(data) {

        CocosHelper.loadImage(data.myHeadImg, this.view.myHead)
        CocosHelper.loadImage(data.otherHeadImg, this.view.tarHead)
        this.showTargetInfo(data.targetList);
        this.view.bluePowerLabel.string = data.targetPower;
        for (let i = 0; i < data.myList.length; ++i) {
            if (data.myList[i].cardId == 0) {
                this.clearRoleInfo(i + 1);
            } else {
                this._deployRoleId[i] = data.myList[i].id;
                this._deployRoleCardId[i] = data.myList[i].cardId;
                this._curVacancy = i;
                this.roleDeploy(data.myList[i]);
            }
        }
        this.reflashList();
    }

    BattleCallback(data) {
        cc.log(data)
        this._combatData = data;
        this._combatStatus = CombatStatus.start;
        this.changeCombatStatus();
        this.showStartFightAnim();
    }

    //开始战斗移动到位
    showStartFightAnim() {
        let anim = this.view.fightRolesNode.getComponent(cc.Animation);
        anim.once(cc.Animation.EventType.FINISHED, () => {
            for (let i = 0; i < this._combatData.cardInfo.length; ++i) {
                this.initRoleStatus(this._combatData.cardInfo[i].index, 1, 1);
            }
            this.showAction();
        })
        this.view.fightRolesNode.getComponent(cc.Animation).play();
    }


    playBuffAnimation(target, buffId, loop) {
        let buffNode = target.getChildByName("deBuffNode").children[buffId];
        buffNode.active = true;
        let spine = buffNode.getComponent(sp.Skeleton);
        let animName = "animation";
        if (buffId == 0) {
            animName = "effect";
        }
        spine.setCompleteListener(() => {
            if (!loop) {
                buffNode.active = false;
            }
        })
        spine.timeScale = 1;
        spine.setAnimation(0, animName, loop);;
    }


    async playRoleAnimation(node, animName, loop, isCombo?) {
        return new Promise((resolve, reject) => {

            if (animName == RoleAnimType.Evasion) {
                let position = node.position;
                CocosHelper.runTweenSync(node, cc.tween().to(0.2, { x: node.position.x + (250 * node.scaleX) }, cc.easeInOut(1)).call(() => {
                    CocosHelper.runTweenSync(node, cc.tween().to(0.2, { position: position }, cc.easeInOut(1)).call(() => {
                        resolve(true);
                    }))
                }))
            } else if (animName == RoleAnimType.die) {
                //角色死亡动画
                CocosHelper.runTweenSync(node, cc.tween().to(1, { opacity: 0 }, cc.easeInOut(1)).call(() => {
                    node.opacity = 255;
                    node.parent.opacity = 0;
                    resolve(true);
                }))
            } else if (animName == RoleAnimType.attack || animName == RoleAnimType.skill) {
                let data = this._combatData.battle[this._combatRoundIndex];
                let spine = node.getComponent(sp.Skeleton);
                spine.timeScale = this._animTimeScale;
                spine.setAnimation(0, animName, loop);
                let damageCount = 1;
                if (data.damageCount) {
                    for (let i = 0; i < data.dam.length; ++i) {
                        data.dam[i].damage = CocosHelper.numberSplitFunc(data.dam[i].damage, data.damageCount);
                    }
                    damageCount = data.damageCount;
                }
                let number = 0;
                spine.setEventListener((track, event) => {
                    switch (event.data.name) {
                        case "Skill_Complete":
                            resolve(true);
                            break;
                        case "OnCreateMagicHarm":
                            if (number < damageCount) {
                                if (data.type == "attack") {
                                    if (animName == RoleAnimType.skill) {
                                        for (let i = 0; i < data.dam.length; ++i) {
                                            let target = this.getActionNode(data.dam[i].index).getChildByName("rolePic");
                                            if (data.dam[i].damage == 0) {
                                                if (number == 0) {
                                                    this.playRoleAnimation(target, RoleAnimType.Evasion, false);
                                                }
                                            } else {
                                                this.playRoleAnimation(target, RoleAnimType.hit, false);
                                                this.showDamageNumber(data.dam[i].index, data.dam[i].damage[number], (data.dam[i].isChc == 1) ? FightDamStatus.baoji : "");
                                                //受击者
                                                if (number == 0) {
                                                    this.showFightBuff(target, data.dam[i].buff);
                                                }
                                                this.changeRoleHp(data.dam[i].index, data.dam[i].damage[number]);
                                                this.changeRoleMp(data.dam[i].index, data.dam[i].getMp);
                                                SoundMgr.inst.playEffect("Sounds/atk");
                                            }
                                        }
                                    }
                                    if (animName == RoleAnimType.attack) {
                                        let target = this.getActionNode(data.dam[isCombo].index).getChildByName("rolePic");
                                        if (data.dam[isCombo].damage == 0) {
                                            this.playRoleAnimation(target, RoleAnimType.Evasion, false);
                                        } else {
                                            this.playRoleAnimation(target, RoleAnimType.hit, false);
                                            this.showDamageNumber(data.dam[isCombo].index, data.dam[isCombo].damage, (data.dam[isCombo].isChc == 1) ? FightDamStatus.baoji : "");
                                            //受击者
                                            this.showFightBuff(target, data.dam[isCombo].buff);
                                            this.changeRoleHp(data.dam[isCombo].index, data.dam[isCombo].damage);
                                            this.changeRoleMp(data.dam[isCombo].index, data.dam[isCombo].getMp);
                                            SoundMgr.inst.playEffect("Sounds/atk");
                                        }
                                    }
                                }
                                if (data.type == "zhiliao") {
                                    for (let i = 0; i < data.dam.length; ++i) {
                                        let target = this.getActionNode(data.dam[i].index).getChildByName("rolePic");
                                        this.playBuffAnimation(target, BuffType.zhiliaoonce, false);
                                        this.showDamageNumber(data.dam[i].index, data.dam[i].damage, FightDamStatus.zhiliao);
                                        //受击者
                                        this.showFightBuff(target, data.dam[i].buff);
                                        this.changeRoleHp(data.dam[i].index, data.dam[i].damage);
                                    }
                                    SoundMgr.inst.playEffect("Sounds/zhiliao");
                                }
                                //攻击者
                                if (number == 0) {
                                    if (data.name != "result") {
                                        this.showFightBuff(node, data.atk[0].buff);
                                        if (data.atk[0].getHp > 0) {
                                            this.playBuffAnimation(node, BuffType.zhiliaoonce, false);
                                            this.showDamageNumber(data.atk[0].index, data.atk[0].getHp, FightDamStatus.xixue);
                                        }
                                        this.changeRoleHp(data.atk[0].index, data.atk[0].getHp);
                                        this.changeRoleMp(data.atk[0].index, data.atk[0].getMp);
                                    }
                                }
                                number++;
                            }
                            break;
                        case "OnPlaySound":
                            console.log("播放声音");
                            break;
                    }
                })
            } else if (animName == RoleAnimType.idle) {
                let spine = node.getComponent(sp.Skeleton);
                spine.setAnimation(0, animName, loop);
                spine.timeScale = this._animTimeScale;
                resolve(true);
            } else if (animName == RoleAnimType.hit) {
                let spine = node.getComponent(sp.Skeleton);
                spine.setAnimation(0, animName, loop);
                spine.timeScale = this._animTimeScale;
                spine.setCompleteListener(() => {
                    spine.setAnimation(0, RoleAnimType.idle, true);
                })
            }
        });

    }

    //获取行动角色Node
    getActionNode(index) {
        let node = this.view.fightRolesNode.getChildByName(`role${index}`);
        return node;
    }

    //行动展示
    showAction() {
        this._combatRoundIndex += 1;
        this.scheduleOnce(this.roleAction, 0.2);
    }

    //展示战斗结果
    showResultNode() {
        this._combatStatus = CombatStatus.end;
        this._combatRoundIndex = this._combatData.battle.length - 1;
        this.view.ResultNode.active = true;
        if (this._combatData.battle[this._combatRoundIndex].isWin == 0) {
            // this.view.ResultNode.getChildByName("title").getComponent(cc.Sprite).spriteFrame = this.resultTitlesSpriteFrame[0];
            for (let i = 1; i <= 5; ++i) {
                this.view.fightRolesNode.getChildByName(`role${i}`).active = false;
            }
            this.view.ResultNode.getChildByName("loseNode").active = true;
        } else {
            // this.view.ResultNode.getChildByName("title").getComponent(cc.Sprite).spriteFrame = this.resultTitlesSpriteFrame[1];
            for (let i = 6; i <= 10; ++i) {
                this.view.fightRolesNode.getChildByName(`role${i}`).active = false;
            }
            this.view.ResultNode.getChildByName("succNode").active = true;
            let rewardNode = this.view.ResultNode.getChildByName("succNode").getChildByName("rewardNode");
            if (!this._combatData.getItem) {
                this._combatData.getItem = [];
            }
            for (let i = 0; i < rewardNode.childrenCount; ++i) {
                if (i < this._combatData.getItem.length) {
                    let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._combatData.getItem[i]);
                    CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, rewardNode.children[i].getComponent(cc.Sprite));
                    CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, rewardNode.children[i].getComponentInChildren(cc.Sprite));
                    rewardNode.children[i].getComponentInChildren(cc.Label).string = this._combatData.getItem[i].number;
                    rewardNode.children[i].active = true;
                } else {
                    rewardNode.children[i].active = false;
                }
            }

            if (this._combatType == CombatType.zhuxian) {
                this.view.next.node.active = true;
            }
            // GameMgr.dataModalMgr.userInfo.setUserLvInfo(this._combatData.lvInfo);
        }
        NoviceGuideMgr.checkGuideShow();
    }

    showFightBuff(node, buff) {
        let buffNode = node.getChildByName("deBuffNode");
        let buffImgs = node.getChildByName("deBuffImgNode");
        for (let i = 0; i < buff.length; ++i) {
            buffNode.children[buff[i]].active = true;
            buffImgs.children[buff[i]].active = true;
        }
    }

    //显示role buff
    showRoundBuff(index, buff) {
        let buffNode = this.getActionNode(index).getChildByName("rolePic").getChildByName("deBuffNode");
        let buffImgs = this.getActionNode(index).getChildByName("rolePic").getChildByName("deBuffImgNode");
        for (let i = 0; i < buffNode.childrenCount; ++i) {
            buffNode.children[i].active = false;
            if (i < buffImgs.childrenCount) {
                buffImgs.children[i].active = false;
            }
            for (let j = 0; j < buff.length; ++j) {
                if (i == buff[j]) {
                    buffNode.children[i].active = true;
                    buffImgs.children[i].active = true;
                }
            }
        }
    }

    //round
    CombatActionRound() {
        let data = this._combatData.battle[this._combatRoundIndex];
        this.view.roundNum.string = `第${data.round}回合`;
        // if (data.round == 1) {
        //     this.view.skip.node.active = true;
        // }
        if (data.buff) {
            for (let i = 0; i < data.buff.length; ++i) {
                this.showRoundBuff(data.buff[i].index, data.buff[i].buff);
            }
        }
        if (data.zhiliao) {
            for (let i = 0; i < data.zhiliao.length; ++i) {
                this.showDamageNumber(data.zhiliao[i].index, data.zhiliao[i].hp, FightDamStatus.zhiliao);
                this.changeRoleHp(data.zhiliao[i].index, data.zhiliao[i].hp)
            }
        }
        if (data.zhongdu) {
            for (let i = 0; i < data.zhongdu.length; ++i) {
                this.showDamageNumber(data.zhongdu[i].index, data.zhongdu[i].hp, FightDamStatus.zhongdu);
                this.changeRoleHp(data.zhongdu[i].index, data.zhongdu[i].hp)
            }
        }
        if (data.liuxue) {
            for (let i = 0; i < data.liuxue.length; ++i) {
                this.showDamageNumber(data.liuxue[i].index, data.liuxue[i].hp, FightDamStatus.zhongshang);
                this.changeRoleHp(data.liuxue[i].index, data.liuxue[i].hp)
            }
        }
        if (data.zhuoshao) {
            for (let i = 0; i < data.zhuoshao.length; ++i) {
                this.showDamageNumber(data.zhuoshao[i].index, data.zhuoshao[i].hp, FightDamStatus.zhuoshao);
                this.changeRoleHp(data.zhuoshao[i].index, data.zhuoshao[i].hp)
            }
        }
    }

    //attack
    async CombatActionAttack() {
        let data = this._combatData.battle[this._combatRoundIndex];
        let curNode = this.getActionNode(data.atk[0].index);
        let curSpine = curNode.getChildByName("rolePic");
        curSpine.getChildByName("info").opacity = 0;
        let initPos = curNode.position;
        let targetPos = new cc.Vec2();
        let posLimit = 200;
        if (initPos.x < 0) {
            posLimit = -200;
        }

        this.view.allNumberBg.getComponent(cc.Sprite).spriteFrame = null;
        this.view.allNumberBg.getComponentInChildren(cc.Label).string = "0";
        this.view.allNumberBg.active = true;
        if (data.type != "zhiliao") {
            let targetNode = this.getActionNode(data.dam[0].index);
            targetPos = new cc.Vec2(targetNode.position.x + posLimit, targetNode.position.y);
            await CocosHelper.runTweenSync(curNode, cc.tween().to(0.1, { x: targetPos.x, y: targetPos.y }, cc.easeInOut(1)));
            this.view.allNumberBg.getComponent(cc.Sprite).spriteFrame = this.allNumberBgsSpriteFrame[0];
            this.view.allNumberBg.getComponentInChildren(cc.Label).font = this.fightFonts[1];
        } else {
            this.view.allNumberBg.getComponent(cc.Sprite).spriteFrame = this.allNumberBgsSpriteFrame[1];
            this.view.allNumberBg.getComponentInChildren(cc.Label).font = this.fightFonts[0];
        }
        await this.playRoleAnimation(curSpine, RoleAnimType.attack, false, 0);
        if (data.type == "combo") {
            await this.playRoleAnimation(curSpine, RoleAnimType.attack, false, 1);
        }
        await CocosHelper.runTweenSync(curNode, cc.tween().to(0.1, { position: initPos }, cc.easeInOut(1)));
        await this.playRoleAnimation(curSpine, RoleAnimType.idle, true);
        curSpine.getChildByName("info").opacity = 255;
        this.view.allNumberBg.active = false;
    }

    //skill
    async CombatActionSkill() {
        let data = this._combatData.battle[this._combatRoundIndex];
        let curNode = this.getActionNode(data.atk[0].index);
        let curSpine = curNode.getChildByName("rolePic");
        curSpine.getChildByName("info").opacity = 0;
        let initPos = curNode.position;
        let posLimit = -100;
        if (initPos.x < 0) {
            posLimit = -100;
        }
        let targetPos = new cc.Vec2(100, -200);
        this.view.allNumberBg.getComponent(cc.Sprite).spriteFrame = null;
        this.view.allNumberBg.getComponentInChildren(cc.Label).string = "0";
        this.view.allNumberBg.active = true;
        if (data.type != "zhiliao") {
            this.view.allNumberBg.getComponent(cc.Sprite).spriteFrame = this.allNumberBgsSpriteFrame[0];
            this.view.allNumberBg.getComponentInChildren(cc.Label).font = this.fightFonts[1];
        } else {
            this.view.allNumberBg.getComponent(cc.Sprite).spriteFrame = this.allNumberBgsSpriteFrame[1];
            this.view.allNumberBg.getComponentInChildren(cc.Label).font = this.fightFonts[0];
        }
        await CocosHelper.runTweenSync(curNode, cc.tween().to(0.1, { x: targetPos.x + posLimit, y: targetPos.y }, cc.easeInOut(1)));
        await this.playRoleAnimation(curSpine, RoleAnimType.skill, false);
        await CocosHelper.runTweenSync(curNode, cc.tween().to(0.1, { position: initPos }, cc.easeInOut(1)));
        await this.playRoleAnimation(curSpine, RoleAnimType.idle, true);
        curSpine.getChildByName("info").opacity = 255;
        this.view.allNumberBg.active = false;
    }

    //角色行动
    async roleAction() {
        cc.log(this._combatRoundIndex)
        if (this._combatRoundIndex >= this._combatData.battle.length || this._combatRoundIndex < 0) {
            return;
        }
        let data = this._combatData.battle[this._combatRoundIndex];
        //回合开始
        if (data.name == CombatActionType.round) {
            this.CombatActionRound();
            this.scheduleOnce(this.showAction, 1)
        }
        //攻击
        if (data.name == CombatActionType.attack) {
            this.showOrHideMask(true, data);
            await this.CombatActionAttack();
            this.showOrHideMask(false, data);
            this.scheduleOnce(this.showAction, 0.2)
        }
        //技能
        if (data.name == CombatActionType.skill) {
            this.showOrHideMask(true, data);
            await this.CombatActionSkill();
            this.showOrHideMask(false, data);
            this.scheduleOnce(this.showAction, 0.2)
        }

        if (data.name == CombatActionType.result) {
            this.scheduleOnce(() => {
                this.showResultNode();
            }, 1)
        }
    }

    showOrHideMask(bool, data) {
        let curNode = this.getActionNode(data.atk[0].index);
        if (bool) {
            this.view.mask.active = true;
            curNode.zIndex = 12;
            this.view.mask.zIndex = 11;
            this.view.allNumberBg.zIndex = 12;
            for (let i = 0; i < data.dam.length; ++i) {
                let target = this.getActionNode(data.dam[i].index);
                target.zIndex = 12;
            }
        } else {
            curNode.zIndex = data.atk[0].index;
            this.view.mask.zIndex = 0;
            this.view.allNumberBg.zIndex = 0;
            for (let i = 0; i < data.dam.length; ++i) {
                let target = this.getActionNode(data.dam[i].index);
                target.zIndex = data.dam[i].index;
            }
            this.view.mask.active = false;
        }
    }

    initNetEvents() {
        // EventCenter.on(GameMessageID.CodeX, this.RoleInfoCallback, this);
        EventCenter.on(GameMessageID.CardInfo, this.CardInfoCallback, this);
        EventCenter.on(GameMessageID.challenge, this.ChallengeCallback, this);
        EventCenter.on(GameMessageID.Battle, this.BattleCallback, this);
    }

    //显示可选择角色
    reflashList() {
        this._curData = GameMgr.dataModalMgr.userInfo.roleCards;
        this._curData.sort((a, b) => {
            return b.power - a.power;
        })
        this.listView.numItems = Math.ceil(this._curData.length / 4);
    }
    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.slice(idx * 4, end);
        item.getComponent(SelectRoleUp).setData(list);
    }
    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
        }, this)

        this.view.downArray.addClick(() => {
            this.allDownArray();
        }, this)

        this.view.fight.addClick(() => {
            this.startFight();
        }, this)

        this.view.back.addClick(() => {
            if (this._combatType == CombatType.zhuxian) {
                if (this._combatData.checkpointInfo) {
                    EventCenter.emit("changeCheckPoint", this._combatData.checkpointInfo, false);
                }
            }
            if (this._combatType == CombatType.daily) {
                if (this._combatData.nowFbId) {
                    EventCenter.emit("changeNowFbId", this._combatData.nowFbId);
                }
            }
            if (this._combatType == CombatType.tower) {
                if (this._combatData.nowFloor) {
                    EventCenter.emit("changeTower", this._combatData.nowFloor);
                }
            }
            if (this._combatType == CombatType.pvp) {
                // if (this._combatData.nowFloor) {
                EventCenter.emit("changeArena", null);
                // }
            }
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
        }, this)

        this.view.next.addClick(() => {
            if (this._combatType == CombatType.zhuxian) {
                if (this._combatData.checkpointInfo) {
                    EventCenter.emit("changeCheckPoint", this._combatData.checkpointInfo, true);
                }
            }
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
        }, this)

        this.view.btnRole.addClick(() => {
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
            FormMgr.open(UIConfig.RolePanel);
        }, this)

        this.view.btnEquip.addClick(() => {
            SoundMgr.inst.playBGM("Sounds/login");
            this.closeSelf();
            FormMgr.open(UIConfig.SmithyPanel);
        }, this)

        this.view.accelerate.addClick(() => {
            let anim = this.view.accelerate.node.getChildByName("anim");
            anim.active = !anim.active;
            this._animTimeScale = anim.active ? 2 : 1;
            CocosHelper.setStorage("animScale", this._animTimeScale);
        }, this)

        this.view.skip.addClick(() => {
            this.showResultNode();
        }, this)
    }

    CardInfoCallback(data) {
        FormMgr.open(UIConfig.RoleInfoPanel, data);
    }

    getHpProgress(index, hp) {
        let cardInfo = this._combatData.cardInfo;
        for (let i = 0; i < cardInfo.length; ++i) {
            if (cardInfo[i].index == index) {
                let maxHp = cardInfo[i].maxHp;
                let progress = hp / maxHp;
                return progress;
            }
        }
    }

    getMpProgress(index, mp) {
        let cardInfo = this._combatData.cardInfo;
        for (let i = 0; i < cardInfo.length; ++i) {
            if (cardInfo[i].index == index) {
                let maxMp = cardInfo[i].maxMp;
                let progress = mp / maxMp;
                return progress;
            }
        }
    }

    async showDamageNumber(index, number, type?) {
        let node = this.getActionNode(index);
        // let list = CocosHelper.splitToFixedCount(number, 5);
        // for (let i = 0; i < list.length; ++i) {
        // let damNumber = list[i];
        let damNumberNode = this.getDamNumberNode();
        damNumberNode.position = new cc.Vec3(node.position.x, node.position.y + 100);
        damNumberNode.opacity = 0;
        this.view.fightRolesNode.addChild(damNumberNode);
        damNumberNode.zIndex = this.view.mask.zIndex + 1;
        damNumberNode.getComponentInChildren(cc.Label).font = this.fightFonts[1];
        if (type == FightDamStatus.baoji || type == FightDamStatus.zhongshang || type == FightDamStatus.liuxue || type == FightDamStatus.zhuoshao) {
            //显示数字
            damNumberNode.getComponentInChildren(cc.Label).font = this.fightFonts[2];
        }
        if (type == FightDamStatus.zhongdu || type == FightDamStatus.xixue || type == FightDamStatus.zhiliao) {
            damNumberNode.getComponentInChildren(cc.Label).font = this.fightFonts[0];
        }
        if (type == FightDamStatus.baoji) {
            damNumberNode.getComponent(cc.Sprite).enabled = true;
        } else {
            damNumberNode.getComponent(cc.Sprite).enabled = false;
        }
        if (type != FightDamStatus.xixue) {
            CocosHelper.runTweenSync(this.view.allNumberBg.children[0], cc.tween().to(0.1, { scale: 1.2 }).call(() => {
                this.view.allNumberBg.getComponentInChildren(cc.Label).string = (Number(this.view.allNumberBg.getComponentInChildren(cc.Label).string) + Math.abs(number)).toString();
            }).to(0.1, { scale: 1.0 }))
        }



        if (number > 0) {
            number = `+${number}`;
        }
        damNumberNode.getComponentInChildren(cc.Label).string = number;
        CocosHelper.runTweenSync(damNumberNode, cc.tween().to(0.05, { opacity: 255, scale: 1.2 }).to(0.1, { scale: 1.0 }).to(0.1, { y: damNumberNode.position.y + 50 }).to(0.2, { opacity: 0 }).call(() => {
            this.removeDamNumberNode(damNumberNode);
        }));
    }

    changeRoleHp(index, number) {
        let node = this.getActionNode(index);
        let progress = this.getHpProgress(index, number);
        let hp = node.getChildByName("rolePic").getChildByName("info").getChildByName("hp");
        let limit = hp.getChildByName("limit");
        let bar = hp.getChildByName("bar");
        hp.getComponent(cc.ProgressBar).progress += progress;

        if (hp.getComponent(cc.ProgressBar).progress > 1) {
            hp.getComponent(cc.ProgressBar).progress = 1;
        }
        if (progress == 1) {
            limit.width = bar.width;
        } else {
            CocosHelper.runTweenSync(limit, cc.tween().to(1, { width: bar.width }, cc.easeInOut(1)).call(() => {
                if (hp.getComponent(cc.ProgressBar).progress <= 0) {
                    cc.log("角色死亡")
                    this.playRoleAnimation(node.getChildByName("rolePic"), RoleAnimType.die, false)
                }
            }));
        }
    }

    changeRoleMp(index, number) {
        let node = this.getActionNode(index);

        let progress = this.getMpProgress(index, number)
        let mp = node.getChildByName("rolePic").getChildByName("info").getChildByName("mp");

        mp.getComponent(cc.ProgressBar).progress += progress;
        if (mp.getComponent(cc.ProgressBar).progress > 1) {
            mp.getComponent(cc.ProgressBar).progress = 1;
        }
        if (mp.getComponent(cc.ProgressBar).progress < 0) {
            mp.getComponent(cc.ProgressBar).progress = 0;
        }
    }


    getDamNumberNode() {
        if (this._damNumberPool.size() > 0) {
            return this._damNumberPool.get();
        } else {
            return cc.instantiate(this.damNumber);
        }
    }
    removeDamNumberNode(np: cc.Node) {
        this._damNumberPool.put(np);
    }
    // update (dt) {}
}
