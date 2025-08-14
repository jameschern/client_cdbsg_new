// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RoleInfoPanel_Auto from "../../../AutoScripts/RoleInfoPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import Alert from "../../alert/Alert";
import MoveingTips from "../../alert/MoveingTips";
import RedPointNode from "../../alert/RedPointNode";
import { EquipPos, ItemSpecies } from "../item/ItemInfo";

const { ccclass, property } = cc._decorator;


@ccclass
export default class RoleInfoPanel extends UIWindow {

    view: RoleInfoPanel_Auto;

    @property([cc.SpriteFrame])
    FactionsSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();

    @property([cc.SpriteFrame])
    StarSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>();


    @property(cc.SpriteFrame)
    emptyEquipSpriteFrame: cc.SpriteFrame = null;

    @property(cc.SpriteFrame)
    emptyArtifactSpriteFrame: cc.SpriteFrame = null;


    @property([cc.Node])
    EquipInfoNodes: cc.Node[] = Array<cc.Node>();


    @property([sp.SkeletonData])
    EquipEffects: sp.SkeletonData[] = Array<sp.SkeletonData>();

    // LIFE-CYCLE CALLBACKS:

    _storyText = "";
    _storyIndex = 0;
    _curData = null;

    _selectCards = [[], [], [], []];
    _curUpStarsData = null;

    _toggleIndex = 1;
    _initRoleInfo = true;
    _initEquipInfo = true;
    _initUpStarsInfo = true;

    _updateCardInfo = false;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        this.showMainNode(this._toggleIndex);
        this.bindRedPoints();
    }

    public onShow(params: any): void {
        this._curData = params;
    }

    showMainNode(index, node?) {
        switch (Number(index)) {
            case 1:
                this.view.roleInfo.active = true;
                this.view.EquipInfo.active = false;
                this.view.UpStarNode.active = false;
                this.view.curExpNumber.node.parent.active = true;
                this.view.curSoulNumber.node.parent.active = false;
                this._toggleIndex = index;
                if (this._initRoleInfo) {
                    this.showRoleInfo();
                    this._initRoleInfo = false;
                }
                break;
            case 2:
                this.view.roleInfo.active = false;
                this.view.EquipInfo.active = true;
                this.view.UpStarNode.active = false;
                this._toggleIndex = index;
                if (this._initEquipInfo) {
                    this.getEquipInfo();
                    this.showHorseInfo();
                    this.showArtifactInfo();
                    this._initEquipInfo = false;
                }
                break;
            case 3:
                this.view.roleInfo.active = false;
                this.view.EquipInfo.active = false;
                this.view.UpStarNode.active = true;
                this.view.curExpNumber.node.parent.active = false;
                this.view.curSoulNumber.node.parent.active = true;
                this._toggleIndex = index;
                if (this._initUpStarsInfo) {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.UpStarsNeedInfo, { cardId: this._curData.cardInfo.id });
                    this._initUpStarsInfo = false;
                }
                break;
            case 4:
                MoveingTips.popUp("功能未解锁");
                node.parent.getChildByName("_Node$toggle" + this._toggleIndex).getComponent(cc.Toggle).isChecked = true;
                break;
            default:
                break;
        }
    }


    showRoleInfo() {
        this.showCardInfo();
        this.showCardStars();
        this.showUpNeedLabel();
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

        this.view.needCoinNum.string = this._curUpStarsData.needInfo.needCoin;
        this.view.curCoinNumber.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
        this.view.needCoinNum.node.color = this._curUpStarsData.needInfo.needCoin < GameMgr.dataModalMgr.userInfo.lingShi ? cc.color(0, 0, 0) : cc.color(255, 0, 0);

        let numer = GameMgr.dataModalMgr.userInfo.getItemCount(this._curUpStarsData.needInfo.needItem.id);
        this.view.needMateNum.string = this._curUpStarsData.needInfo.needItem.number;
        this.view.curSoulNumber.string = numer;
        this.view.needMateNum.node.color = this._curUpStarsData.needInfo.needItem.number < numer ? cc.color(0, 0, 0) : cc.color(255, 0, 0);

        this.showUpStarsNeedCards();

    }

    showUpStarsNeedCards() {

        let needCard = this._curUpStarsData.needInfo.needCard;
        if (needCard) {
            let cardNode = this.view.needCardsNode.children[0];
            let cardInfo = GameMgr.dataModalMgr.getCardInfoById(needCard.cardId);
            CocosHelper.setRoleIcon(`RoleImg/${cardInfo.pic}`, cardNode.getChildByName("cardImg").getComponent(cc.Sprite));
            CocosHelper.setRoleIcon(`Factions/faction${cardInfo.factions}`, cardNode.getChildByName("cardFaction").getComponent(cc.Sprite));
            CocosHelper.setRoleIcon(`RoleQuality/quality${cardInfo.quality - 1}`, cardNode.getComponent(cc.Sprite));
            cardNode.getChildByName("cardName").getComponent(cc.Label).string = cardInfo.name;
            cardNode.getChildByName("cardNum").getComponent(cc.Label).string = `0/${needCard.number}`;
            cardNode.getChildByName("cardStar").getComponentInChildren(cc.Label).string = `x${needCard.star}`;
            cardNode.getComponent(ButtonPlus).addClick(() => {
                FormMgr.open(UIConfig.SelectUpStarsCardPanel, { data: needCard, id: this._curData.cardInfo.id, index: 0, select: this._selectCards });
            }, this)
        }

        let cards = this._curUpStarsData.needInfo.needFactionCard;
        if (cards) {
            for (let i = 1; i < this.view.needCardsNode.childrenCount; ++i) {
                let cardNode = this.view.needCardsNode.children[i];
                let index = i - 1;
                if (index < cards.length) {
                    CocosHelper.setRoleIcon(`Factions/faction${cards[index].faction}`, cardNode.getChildByName("cardFaction").getComponent(cc.Sprite));
                    CocosHelper.setRoleIcon(`RoleQuality/quality${cards[index].quality - 1}`, cardNode.getComponent(cc.Sprite));
                    cardNode.getChildByName("cardNum").getComponent(cc.Label).string = `0/${cards[index].number}`;
                    // cardNode.getChildByName("cardStar").getComponentInChildren(cc.Label).string = `x${needCard.star}`;
                    cardNode.getChildByName("cardStar").active = false;
                    cardNode.getComponent(ButtonPlus).addClick(() => {
                        FormMgr.open(UIConfig.SelectUpStarsCardPanel, { data: cards[index], id: this._curData.cardInfo.id, index: i, select: this._selectCards })
                    }, this)
                    cardNode.active = true;
                } else {
                    cardNode.active = false;
                }
            }
        } else {
            for (let i = 1; i < this.view.needCardsNode.childrenCount; ++i) {
                let cardNode = this.view.needCardsNode.children[i];
                cardNode.active = false;
            }
        }
    }

    selectUpStarsCardsCallback(data) {
        cc.log(data)
        let cardNum = this.view.needCardsNode.children[data.index].getChildByName("cardNum");
        this._selectCards[data.index] = data.cards;
        if (data.index == 0) {
            cardNum.getComponent(cc.Label).string = `${data.cards.length}/${this._curUpStarsData.needInfo.needCard.number}`;
        } else {
            cardNum.getComponent(cc.Label).string = `${data.cards.length}/${this._curUpStarsData.needInfo.needFactionCard[data.index - 1].number}`;
        }
    }

    changeToggle(event) {
        let index = event.node._name[event.node._name.length - 1];
        this.showMainNode(index, event.node)
    }


    bindBtnEvents() {
        this.view.close.addClick(() => {
            if (this._updateCardInfo) {
                EventCenter.emit("UpdateCardsInfo");
            }
            this.closeSelf();
        }, this)

        this.view.story.addClick(() => {
            this.view.node_story.active = this.view.node_story.active ? false : true;
            if (!this.view.node_story.active) {
                this.unschedule(this.showStoryLab);
                this._storyIndex = 0;
                this.view.lab_story.string = "";
            } else {
                this.schedule(this.showStoryLab, 0.1);
            }
        }, this)

        this.view.up.addClick(() => {
            cc.log("升级")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.LvUp, { cardId: this._curData.cardInfo.id });
        }, this)

        this.view.wear.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ClickWear, { cardId: this._curData.cardInfo.id });

            cc.log("一键穿戴")
        }, this)

        this.view.unEquip.addClick(() => {
            // if (!this._curData.cardInfo.equInfo.atkEquId && !this._curData.cardInfo.equInfo.jacketEquId && !this._curData.cardInfo.equInfo.trousersEquId && !this._curData.cardInfo.equInfo.trousersEquId) {
            //     MoveingTips.popUp("当前没有穿戴任何装备~");
            //     return;
            // }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ClickUnWear, { cardId: this._curData.cardInfo.id });
            cc.log("一键卸下")
        }, this)

        this.view.upStar.addClick(() => {
            this.view.UpStarNode.active = true;
        }, this)

        this.view.sureUp.addClick(() => {
            cc.log("升星")
            let FactionCardIds = this._selectCards[1].concat(this._selectCards[2], this._selectCards[3])
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.UpStars, { needCardIds: this._selectCards[0], needFactionCardIds: FactionCardIds, cardId: this._curData.cardInfo.id });
        }, this)

        this.view.reset.addClick(() => {
            cc.log("重置")
            Alert.popUp(0, "是否重置当前武将,返还培养道具?", (bool) => {
                cc.log(bool)
            })

        }, this)

        this.view.details.addClick(() => {
            FormMgr.open(UIConfig.RoleBasicAttribute, this._curData.cardInfo)
        }, this)

        this.view.warHorse.addClick(() => {
            FormMgr.open(UIConfig.HorseChange, { horseId: this._curData.cardInfo.equInfo[EquipPos.horse], cardId: this._curData.cardInfo.id });
        }, this)

        this.view.artifact.addClick(() => {
            if (this._curData.cardInfo.equInfo[EquipPos.artifact]) {
                FormMgr.open(UIConfig.ArtifactInfo, {
                    data: { id: this._curData.cardInfo.equInfo[EquipPos.artifact] },
                    isWear: true,
                })
            } else {
                FormMgr.open(UIConfig.ArtifactChange, { cardId: this._curData.cardInfo.cardId, id: this._curData.cardInfo.id })
            }

        }, this)

        //武器
        this.view.equip1.addClick(() => {
            if (this._curData.cardInfo.equInfo[EquipPos.weapon]) {
                FormMgr.open(UIConfig.ItemInfo, {
                    id: this._curData.cardInfo.equInfo[EquipPos.weapon],
                    type: ItemSpecies.equip,
                    isWear: true,
                    cardId: this._curData.cardInfo.id,
                    pos: EquipPos.weapon,
                });
            } else {
                FormMgr.open(UIConfig.EquipChange, {
                    pos: EquipPos.weapon,
                    cardId: this._curData.cardInfo.id,
                    id: 0,
                })
            }

        }, this)

        //上衣
        this.view.equip2.addClick(() => {
            if (this._curData.cardInfo.equInfo[EquipPos.jacket]) {
                FormMgr.open(UIConfig.ItemInfo, {
                    id: this._curData.cardInfo.equInfo[EquipPos.jacket],
                    type: ItemSpecies.equip,
                    isWear: true,
                    cardId: this._curData.cardInfo.id,
                    pos: EquipPos.jacket,
                })
            } else {
                FormMgr.open(UIConfig.EquipChange, {
                    pos: EquipPos.jacket,
                    cardId: this._curData.cardInfo.id,
                    id: 0,
                })
            }
        }, this)

        //下装
        this.view.equip3.addClick(() => {
            if (this._curData.cardInfo.equInfo[EquipPos.belt]) {
                FormMgr.open(UIConfig.ItemInfo, {
                    id: this._curData.cardInfo.equInfo[EquipPos.belt],
                    type: ItemSpecies.equip,
                    isWear: true,
                    cardId: this._curData.cardInfo.id,
                    pos: EquipPos.belt,
                })
            } else {
                FormMgr.open(UIConfig.EquipChange, {
                    pos: EquipPos.belt,
                    cardId: this._curData.cardInfo.id,
                    id: 0,
                })
            }
        }, this)

        //鞋子
        this.view.equip4.addClick(() => {
            if (this._curData.cardInfo.equInfo[EquipPos.Shoes]) {
                FormMgr.open(UIConfig.ItemInfo, {
                    id: this._curData.cardInfo.equInfo[EquipPos.Shoes],
                    type: ItemSpecies.equip,
                    isWear: true,
                    cardId: this._curData.cardInfo.id,
                    pos: EquipPos.Shoes,
                })
            } else {
                FormMgr.open(UIConfig.EquipChange, {
                    pos: EquipPos.Shoes,
                    cardId: this._curData.cardInfo.id,
                    id: 0,
                })
            }
        }, this)


    }

    showCardInfo() {
        let tableConfig = GameMgr.dataModalMgr.getCardInfoById(this._curData.cardInfo.cardId);
        if (!tableConfig) {
            cc.error("tableInfo error");
            return;
        }
        this._storyText = tableConfig.context;
        this.view.roleName.string = tableConfig.name;
        CocosHelper.setRoleSP(`Role/${tableConfig.pic}/${tableConfig.pic}`, this.view.role.getComponent(sp.Skeleton));
        this.view.factions.spriteFrame = this.FactionsSpriteFrame[tableConfig.factions - 1];


        CocosHelper.setItemIcon(`Skill/${this._curData.cardInfo.skillInfo.icon}`, this.view.skillImg);
        this.view.skillName.string = this._curData.cardInfo.skillInfo.name;
        this.view.skilldes.string = this._curData.cardInfo.skillInfo.context;
        this.showCardStats(true);
    }

    showCardStats(init?) {
        this.view.lab_atk.string = this._curData.cardInfo.atk;
        this.view.lab_def.string = this._curData.cardInfo.def;
        this.view.lab_hp.string = this._curData.cardInfo.hp;
        this.view.lab_speed.string = this._curData.cardInfo.speed;
        this.view.lab_lv.string = `${this._curData.cardInfo.lv}级 / ${this._curData.cardInfo.maxLv}级`;
        this.view.lvUpNumber.string = this._curData.lvUpNumber == 1 ? `升级` : `升${this._curData.lvUpNumber}级`;
        if (init) {
            this.view.lab_power.string = this._curData.cardInfo.power;
        } else {
            this.cardPowerChange(this._curData.cardInfo.power);
            GameMgr.dataModalMgr.userInfo.updateCardPower(this._curData.cardInfo.id, this._curData.cardInfo.power);
            this._updateCardInfo = true;
        }
    }

    //
    cardPowerChange(num) {
        CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labPowerTxt: num }));
        // this.view.tongQianLab.string = num;
    }
    get labPowerTxt(): number {
        return Number(this.view.lab_power.string);
    }
    set labPowerTxt(txt: number) {
        this.view.lab_power.string = "" + Math.floor(txt);
    }

    //
    cardAllPowerChange(num) {
        this.view.allPower.opacity = 255;
        CocosHelper.runTweenSync(this, cc.tween().to(0.5, { labAllPowerTxt: num }).call(() => {
            CocosHelper.runTweenSync(this.view.allPower, cc.tween().to(0.5, { opacity: 0 }))
        }));
        // this.view.tongQianLab.string = num;
    }
    get labAllPowerTxt(): number {
        return Number(this.view.lab_allpower.string);
    }
    set labAllPowerTxt(txt: number) {
        this.view.lab_allpower.string = "" + Math.floor(txt);
    }

    showStoryLab() {
        if (this._storyIndex >= this._storyText.length) {
            this.unschedule(this.showStoryLab);
            this._storyIndex = 0;
            return;
        }
        this.view.lab_story.string += this._storyText[this._storyIndex];
        this._storyIndex++;
    }

    getEquipInfo() {
        let equipInfo = this._curData.cardInfo.equInfo;
        for (let i = 0; i < this.EquipInfoNodes.length; ++i) {
            switch (i) {
                case 0:
                    this.showEquipInfo(this.EquipInfoNodes[i], equipInfo[EquipPos.weapon]);
                    break;
                case 1:
                    this.showEquipInfo(this.EquipInfoNodes[i], equipInfo[EquipPos.jacket]);
                    break;
                case 2:
                    this.showEquipInfo(this.EquipInfoNodes[i], equipInfo[EquipPos.belt]);
                    break;
                case 3:
                    this.showEquipInfo(this.EquipInfoNodes[i], equipInfo[EquipPos.Shoes]);
                    break;
                case 4:
                    // this.showHorseInfo(this.EquipInfoNodes[i], equipInfo[EquipPos.horse]);
                    break;
                case 5:
                    // this.showEquipInfo(this.EquipInfoNodes[i], equipInfo[EquipPos.artifact]);
                    break;
            }
        }
    }

    showCardStars() {

        for (let i = 0; i < this.view.starNode.childrenCount; ++i) {
            if (i < this._curData.cardInfo.maxStar) {
                if (i < this._curData.cardInfo.star) {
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

    showHorseInfo() {
        let node = this.view.warHorse.node;
        let equipImg = node.getChildByName("horseImg");
        let id = this._curData.cardInfo.equInfo[EquipPos.horse];
        if (!id) {
            node.getComponent(cc.Sprite).spriteFrame = this.emptyEquipSpriteFrame;
            equipImg.getComponent(cc.Sprite).spriteFrame = null;
            return;
        }

        let info = GameMgr.dataModalMgr.getHorseTableByIndex(id);
        CocosHelper.setItemIcon(`ItemQuality/${info.quality}`, node.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`Items/${info.pic}`, equipImg.getComponent(cc.Sprite));

    }

    showArtifactInfo() {
        let id = this._curData.cardInfo.equInfo[EquipPos.artifact];
        if (!id) {
            this.view.artifact.node.getComponent(cc.Sprite).spriteFrame = this.emptyEquipSpriteFrame;
            this.view.artifact.node.getChildByName("artifactImg").getComponent(cc.Sprite).spriteFrame = null;
            return;
        }
        let info = GameMgr.dataModalMgr.getItemInfoById(id);
        CocosHelper.setItemIcon(`ItemQuality/${info.quality}`, this.view.artifact.node.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`Items/${info.icon}`, this.view.artifact.node.getChildByName("artifactImg").getComponent(cc.Sprite));
    }

    showEquipInfo(node, id) {
        if (!id) {
            node.parent.getComponent(cc.Sprite).spriteFrame = this.emptyEquipSpriteFrame;
            node.active = false;
            return;
        }
        let itemInfo = GameMgr.dataModalMgr.getEquipInfoById(id);
        let equipImg = node.getChildByName("equipImg");
        let starsNode = node.getChildByName("equipStarNode");
        let effectNode = node.getChildByName("effect");
        CocosHelper.setItemIcon(`Equip/equip_${itemInfo.icon}`, equipImg.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`ItemQuality/${itemInfo.quality}`, node.parent.getComponent(cc.Sprite));
        if (itemInfo.quality == 5) {
            effectNode.getComponent(sp.Skeleton).skeletonData = this.EquipEffects[0];
            effectNode.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
        } else if (itemInfo.quality == 6) {
            effectNode.getComponent(sp.Skeleton).skeletonData = this.EquipEffects[1];
            effectNode.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
        } else {
            effectNode.getComponent(sp.Skeleton).skeletonData = null;
        }

        for (let i = 0; i < starsNode.childrenCount; ++i) {
            if (i < itemInfo.starLv) {
                starsNode.children[i].active = true;
            } else {
                starsNode.children[i].active = false;
            }
        }
        node.active = true;
    }

    showUpNeedLabel() {
        this.view.needGold.string = `${this._curData.needCoin}`;
        this.view.curCoinNumber.string = GameMgr.dataModalMgr.userInfo.lingShi.toString();
        this.view.needGold.node.color = GameMgr.dataModalMgr.userInfo.lingShi >= this._curData.needCoin ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
        this.view.needExp.string = this._curData.needExp;
        this.view.curExpNumber.string = this._curData.userExp;
        this.view.needExp.node.color = this._curData.userExp >= this._curData.needExp ? cc.color(0, 0, 0) : cc.color(255, 0, 0);
    }

    ClickWearCallback(data) {
        this._curData = data;
        this.showCardStats();
        this.getEquipInfo();
        // MoveingTips.popUp("已穿戴所有装备");
    }
    ClickUnWearCallback(data) {
        this._curData = data;
        this.showCardStats();
        this.getEquipInfo();
        // MoveingTips.popUp("已卸下所有装备");
    }

    LvUpCallback(data) {
        this._curData = data;
        // this.view.LvUpTip.opacity = 255;
        // CocosHelper.runTweenSync(this.view.LvUpTip, cc.tween().to(0.5, { y: this.view.LvUpTip.y + 200 }).call(() => {
        //     this.view.LvUpTip.y = this.view.LvUpTip.y - 200;
        //     this.view.LvUpTip.opacity = 0;
        // }));

        // MoveingTips.popUp("升级成功");
        this.playUpEffect();
        SoundMgr.inst.playEffect("Sounds/up");
        GameMgr.dataModalMgr.userInfo.updateCardLv(data.cardInfo.id, data.cardInfo.lv);

        this.showCardStats();
        this.showUpNeedLabel();
    }

    playUpEffect() {
        let spine = this.view.upEffect.getComponent(sp.Skeleton);
        spine.setAnimation(0, "animation", false);
    }

    WearCallback(data) {
        cc.log(data)
        this._curData = data;
        this.showCardStats();
        this.getEquipInfo();
        FormMgr.close(UIConfig.EquipChange)
        FormMgr.close(UIConfig.ItemInfo)
    }
    UnWearCallback(data) {
        this._curData = data;
        cc.log(data)
        this.showCardStats();
        this.getEquipInfo();
        FormMgr.close(UIConfig.EquipChange)
        FormMgr.close(UIConfig.ItemInfo)
    }

    UpStarsNeedInfoCallback(data) {
        cc.log(data);
        this._curUpStarsData = data;
        this.showUpStarsInfo();
    }

    UpStarsCallback(data) {
        cc.log(data)
        // MoveingTips.popUp("升星成功");
        this.playUpEffect();
        SoundMgr.inst.playEffect("Sounds/up");
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.UpStarsNeedInfo, { cardId: this._curData.cardInfo.id });
        GameMgr.dataModalMgr.userInfo.removeRoleCardById(data.removePlayerCardIds);
        this._curData.cardInfo = data.cardInfo;
        this._curData.lvUpNumber = data.lvUpNumber;
        this._curData.needCoin = data.needCoin;
        this._curData.needExp = data.needExp;
        this.showCardStats();
        this.showCardStars();
        this.showUpNeedLabel();
        this._selectCards = [[], [], [], []];

        GameMgr.dataModalMgr.userInfo.updateCardStar(data.cardInfo.id, data.cardInfo.star);
    }

    HorseUpOrDownCallback(data) {
        cc.log(data);
        this._curData.cardInfo = data.cardInfo;
        this.showCardStats();
        this.showHorseInfo();
        FormMgr.close(UIConfig.HorseChange)
    }

    ArtifactUpCallback(data) {
        cc.log(data);
        this._curData.cardInfo = data.cardInfo;
        this.showCardStats();
        this.showArtifactInfo();
    }

    UpdateAllPowerCallback(data) {
        this.cardAllPowerChange(data.addPower);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ClickWear, this.ClickWearCallback, this);
        EventCenter.on(GameMessageID.ClickUnWear, this.ClickUnWearCallback, this);
        EventCenter.on(GameMessageID.Wear, this.WearCallback, this);
        EventCenter.on(GameMessageID.UnWear, this.UnWearCallback, this);
        EventCenter.on(GameMessageID.LvUp, this.LvUpCallback, this);
        EventCenter.on(GameMessageID.UpStarsNeedInfo, this.UpStarsNeedInfoCallback, this);
        EventCenter.on(GameMessageID.UpStars, this.UpStarsCallback, this);
        EventCenter.on("selectUpStarsCards", this.selectUpStarsCardsCallback, this);
        EventCenter.on(GameMessageID.HorseUp, this.HorseUpOrDownCallback, this);
        EventCenter.on(GameMessageID.HorseDown, this.HorseUpOrDownCallback, this);
        EventCenter.on(GameMessageID.ArtifactUp, this.ArtifactUpCallback, this);
        EventCenter.on(GameMessageID.UPDATE_USER_POWER, this.UpdateAllPowerCallback, this);
    }

    bindRedPoints() {

        this.view.toggle1.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.toggle1.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.toggle2.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.toggle2.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.toggle3.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.toggle3.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.up.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.up.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.equip1.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.equip1.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.equip2.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.equip2.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.equip3.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.equip3.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.equip4.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.equip4.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.warHorse.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.warHorse.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.artifact.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.artifact.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

        this.view.sureUp.node.getChildByName("RedPointNode").getComponent(RedPointNode).cardId = this._curData.cardInfo.id;
        this.view.sureUp.node.getChildByName("RedPointNode").getComponent(RedPointNode).onShow();

    }


    // update (dt) {}
}
