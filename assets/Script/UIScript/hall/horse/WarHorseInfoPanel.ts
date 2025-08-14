// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import WarHorseInfoPanel_Auto from "../../../AutoScripts/WarHorseInfoPanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import RedPointNode from "../../alert/RedPointNode";

const { ccclass, property } = cc._decorator;

@ccclass
export default class WarHorseInfoPanel extends UIWindow {

    view: WarHorseInfoPanel_Auto;

    @property([cc.SpriteFrame])
    StarSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    _curData = null;
    _curUpStarsData = null;

    _toggleIndex = 1;
    _initRoleInfo = true;
    _initUpStarsInfo = true;
    _updateWarHorseInfo = false;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();

    }

    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetHorseInfo, { petId: params });
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
        this.showMainNode(this._toggleIndex);
    }

    changeToggle(event) {
        let index = event.node._name[event.node._name.length - 1];
        this.showMainNode(index, event.node)
    }

    showMainNode(index, node?) {
        switch (Number(index)) {
            case 1:
                this.view.roleInfo.active = true;
                this.view.UpStarNode.active = false;
                this._toggleIndex = index;
                if (this._initRoleInfo) {
                    this.showHorseInfo();
                    this._initRoleInfo = false;
                }
                break;
            case 2:
                this.view.roleInfo.active = false;
                this.view.UpStarNode.active = true;
                this._toggleIndex = index;
                if (this._initUpStarsInfo) {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.HorseUpStarInfo, { petId: this._curData.petInfo.petId });
                    this._initUpStarsInfo = false;
                }
                break;
            default:
                break;
        }
    }

    showHorseInfo() {
        // this.showHorse();
        // this.showHorseStars();
        // this.showUpNeedLabel();
    }

    showHorse() {
        let info = GameMgr.dataModalMgr.getHorseTableByIndex(this._curData.petInfo.petId);
        if (!info) {
            cc.error("info error");
            return;
        }
        this.view.horseName.string = info.name;
        CocosHelper.setHorseSP(`Horse/${info.pic}/${info.pic}`, this.view.horseSp.getComponent(sp.Skeleton));
        
        this.view.skilldes.string = info.context;
        this.showHorseStats(true);
    }

    showHorseStats(init?) {
        this.view.lab_atk.string = this._curData.petInfo.atk;
        this.view.lab_def.string = this._curData.petInfo.def;
        this.view.lab_hp.string = this._curData.petInfo.hp;
        this.view.lab_lv.string = `${this._curData.petInfo.lv}级`;
        this.view.lab_speed.string = this._curData.petInfo.speed;
        if (init) {
            this.view.lab_power.string = this._curData.petInfo.power;
        } else {
            this.horsePowerChange(this._curData.petInfo.power);
            this._updateWarHorseInfo = true;
        }
    }



    showLvUpNeedMate() {
        for (let i = 0; i < this._curData.lvUpNeed.length; ++i) {
            if (this._curData.lvUpNeed[i].id == 1) {
                this.view.needGold.string = this._curData.lvUpNeed[i].number;
                this.view.curCoinNumber.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
                this.view.needGold.node.color = this._curData.lvUpNeed[i].number <= GameMgr.dataModalMgr.userInfo.lingShi ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
            }
            if (this._curData.lvUpNeed[i].id == 522) {
                let count = GameMgr.dataModalMgr.userInfo.getItemCount(522);
                this.view.needExp.string = this._curData.lvUpNeed[i].number;
                this.view.curExpNumber.string = count;
                this.view.needExp.node.color = this._curData.lvUpNeed[i].number <= count ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
            }
        }
    }

    showHorseStars() {
        let info = GameMgr.dataModalMgr.getHorseTableByIndex(this._curData.petInfo.petId);
        for (let i = 0; i < this.view.starNode.childrenCount; ++i) {
            if (i < info.maxStar) {
                if (i < this._curData.petInfo.star) {
                    this.view.starNode.children[i].getComponent(cc.Sprite).spriteFrame = this.StarSpriteFrame[1];
                } else {
                    this.view.starNode.children[i].getComponent(cc.Sprite).spriteFrame = this.StarSpriteFrame[0];
                }
                this.view.starNode.children[i].active = true;
            } else {
                this.view.starNode.children[i].active = false;
            }
        }
    }

    showUpNeedLabel() {
        this.view.needGold.string = `${this._curData.needCoin}`;
        this.view.curCoinNumber.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
        this.view.needGold.node.color = GameMgr.dataModalMgr.userInfo.lingShi >= this._curData.needCoin ? cc.color(0, 0, 0) : cc.color(255, 0, 0);

        this.view.needExp.string = `${this._curData.needExp}`;
        this.view.curExpNumber.string = this._curData.userExp;
        this.view.needExp.node.color = this._curData.userExp >= this._curData.needExp ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
    }

    showUpStarsInfo() {
        this.view.UpCurMaxLv.string = `${this._curUpStarsData.nowInfo.maxLv}`;
        this.view.UpNextMaxLv.string = `${this._curUpStarsData.nextInfo.maxLv}`;

        this.view.UpCurHp.string = `${this._curUpStarsData.nowInfo.hpCoe}%`;
        this.view.UpNextHp.string = `${this._curUpStarsData.nextInfo.hpCoe}%`;

        this.view.UpCurAtk.string = `${this._curUpStarsData.nowInfo.atkCoe}%`;
        this.view.UpNextAtk.string = `${this._curUpStarsData.nextInfo.atkCoe}%`;

        this.view.UpCurDef.string = `${this._curUpStarsData.nowInfo.defCoe}%`;
        this.view.UpNextDef.string = `${this._curUpStarsData.nextInfo.defCoe}%`;

        this.view.UpCurSpeed.string = `${this._curUpStarsData.nowInfo.speedCoe}%`;
        this.view.UpNextSpeed.string = `${this._curUpStarsData.nextInfo.speedCoe}%`;

        this.view.UpCurStarts.string = `x${this._curUpStarsData.nowInfo.star}`;
        this.view.UpNextStarts.string = `x${this._curUpStarsData.nextInfo.star}`;


        for (let i = 0; i < this._curUpStarsData.needInfo.needItem.length; ++i) {
            if (this._curUpStarsData.needInfo.needItem[i].id == 1) {
                this.view.needCoinNum.string = this._curUpStarsData.needInfo.needItem[i].number;
                this.view.curCoinNumber.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
                this.view.needCoinNum.node.color = this._curUpStarsData.needInfo.needItem[i].number <= GameMgr.dataModalMgr.userInfo.lingShi ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
            } else {
                let curCount = GameMgr.dataModalMgr.userInfo.getItemCount(this._curUpStarsData.needInfo.needItem[i].id);

                let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._curUpStarsData.needInfo.needItem[i]);
                CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.needHorse.getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.needHorse.getComponentInChildren(cc.Sprite));
                this.view.needHorse.getComponentInChildren(cc.Label).string = `${this._curUpStarsData.needInfo.needItem[i].number}/${curCount}`;
                this.view.needHorse.getComponentInChildren(cc.Label).node.color = this._curUpStarsData.needInfo.needItem[i].number <= curCount ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
            }
        }
        // let numer = GameMgr.dataModalMgr.userInfo.getItemCount(this._curUpStarsData.needInfo.needItem.id);
        // this.view.needMateNum.string = this._curUpStarsData.needInfo.needItem.number;
        // this.view.needMateNum.node.color = this._curUpStarsData.needInfo.needItem.number < numer ? cc.color(0, 0, 0) : cc.color(255, 0, 0);

        // this.showUpStarsNeedCards();

    }

    GetHorseInfoCallback(data) {
        cc.log(data)
        this._curData = data;
        this.showHorse();
        this.showHorseStars();
        this.showLvUpNeedMate();
        this.bindRedPoints();
    }

    HorseLvUpCallback(data) {
        this._curData = data;
        this.playUpEffect();
        SoundMgr.inst.playEffect("Sounds/up");
        this.showHorseStats();
        this.showLvUpNeedMate();

    }

    HorseUpStarCallback(data) {
        this._curData.petInfo = data.petInfo;
        this.playUpEffect();
        SoundMgr.inst.playEffect("Sounds/up");
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.HorseUpStarInfo, { petId: this._curData.petInfo.petId });
        this.showHorseStats();
        this.showHorseStars();

    }

    HorseUpStarInfoCallback(data) {
        cc.log(data);
        this._curUpStarsData = data;
        this.showUpStarsInfo();
    }

    playUpEffect() {
        let spine = this.view.upEffect.getComponent(sp.Skeleton);
        spine.setAnimation(0, "animation", false);
    }

    //战力改变 设置
    horsePowerChange(num) {
        CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labPowerTxt: num }));
        // this.view.tongQianLab.string = num;
    }
    get labPowerTxt(): number {
        return Number(this.view.lab_power.string);
    }
    set labPowerTxt(txt: number) {
        this.view.lab_power.string = "" + Math.floor(txt);
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            if (this._updateWarHorseInfo) {
                EventCenter.emit("UpdateHorseInfo");
            }
            this.closeSelf();
        }, this)

        this.view.up.addClick(() => {
            cc.log("升级")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.HorseLvUp, { petId: this._curData.petInfo.petId });
        }, this)

        this.view.sureUp.addClick(() => {
            cc.log("升星")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.HorseUpStar, { petId: this._curData.petInfo.petId });
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetHorseInfo, this.GetHorseInfoCallback, this);
        EventCenter.on(GameMessageID.HorseLvUp, this.HorseLvUpCallback, this);
        EventCenter.on(GameMessageID.HorseUpStar, this.HorseUpStarCallback, this);
        EventCenter.on(GameMessageID.HorseUpStarInfo, this.HorseUpStarInfoCallback, this);
    }

    bindRedPoints() {

        this.view.toggle1.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.petInfo.id;
        this.view.toggle1.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.toggle2.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.petInfo.id;
        this.view.toggle2.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

       

        this.view.up.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.petInfo.id;
        this.view.up.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.sureUp.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.petInfo.id;
        this.view.sureUp.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

    }
    // update (dt) {}
}
