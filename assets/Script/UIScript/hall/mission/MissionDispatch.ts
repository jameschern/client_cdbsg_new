// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MissionDispatch_Auto from "../../../AutoScripts/MissionDispatch_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import RoleDispatch from "./RoleDispatch";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MissionDiapatch extends UIWindow {

    view: MissionDispatch_Auto;
    @property(ListUtil)
    listView: ListUtil = null;


    @property([cc.SpriteFrame])
    factionsSpriteFrame: cc.SpriteFrame[] = new Array<cc.SpriteFrame>();

    @property([cc.SpriteFrame])
    roleQualitySpriteFrame: cc.SpriteFrame[] = new Array<cc.SpriteFrame>();

    // LIFE-CYCLE CALLBACKS:
    _roleCards;
    _missionData;
    _disCards;
    _selectCards = [0, 0];
    _selectNum = 0;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        this.showMissionData();
        this.reflashList();
    }

    public onShow(params: any): void {
        this._missionData = params.mission;
        this._disCards = params.disCards;
    }

    showMissionData() {
        this.view.missionName.string = this._missionData.title;
        this.view.missionDesc.string = "帝国戍边军近来军备吃紧，将新的军备订单交付给各地的铁匠";

        //设置道具图标
        cc.log(this._missionData)
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(this._missionData.reward[0]);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.rewardQuality);
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.rewardImg);
        this.view.rewardNum.string = this._missionData.reward[0].number;

        // this.view.factionNum.string = 
        CocosHelper.setItemIcon(`ItemQuality/${this._missionData.needCardStar}`, this.view.conditionQuality);
        this.view.conditionFactions.spriteFrame = this.factionsSpriteFrame[this._missionData.needCardFaction - 1];

    }

    checkMissionConditions(data) {
        let cardInfo = GameMgr.dataModalMgr.getCardInfoById(data.cardId);
        if (cardInfo.factions != this._missionData.needCardFaction || data.quality < this._missionData.needCardStar) {
            MoveingTips.popUp("选择武将不符合悬赏条件");
            return false;
        }
        if (this._selectCards.indexOf(data.id) != -1) {
            MoveingTips.popUp("武将已选择");
            return false;
        }
        let index = this._selectCards.indexOf(0);
        if (index == -1) {
            MoveingTips.popUp("当前派遣人数已满");
            return false;
        }

        this.showSelectRole(data);
        return true;
    }

    checkSelectRole(id) {
        let index = this._selectCards.indexOf(id);
        if (index < 0) {
            return false;
        } else {
            return true;
        }
    }

    showSelectRole(data) {
        let index = this._selectCards.indexOf(0);
        let cardInfo = GameMgr.dataModalMgr.getCardInfoById(data.cardId);
        let quality = this.view.roleNode.children[index].getChildByName("quality");
        let faction = this.view.roleNode.children[index].getChildByName("faction");
        let roleName = this.view.roleNode.children[index].getChildByName("roleName");
        let role = this.view.roleNode.children[index].getChildByName("role");
        quality.getComponent(cc.Sprite).spriteFrame = this.roleQualitySpriteFrame[cardInfo.quality - 1];
        faction.getComponent(cc.Sprite).spriteFrame = this.factionsSpriteFrame[cardInfo.factions - 1];
        roleName.getComponent(cc.Label).string = cardInfo.name;
        CocosHelper.setRoleIcon(`RoleImg/${cardInfo.pic}`, role.getComponent(cc.Sprite));

        quality.active = true;
        faction.active = true;
        roleName.active = true;
        role.active = true;
        this._selectNum += 1;
        this.view.factionNum.string = `${this._selectNum}/2`;
        this.view.qualityNum.string = `${this._selectNum}/2`;
        this._selectCards[index] = data.id;
    }

    clearSelectRole(event, index) {
        if (this._selectCards[index] == 0) {
            return;
        }
        let quality = this.view.roleNode.children[index].getChildByName("quality");
        let faction = this.view.roleNode.children[index].getChildByName("faction");
        let roleName = this.view.roleNode.children[index].getChildByName("roleName");
        let role = this.view.roleNode.children[index].getChildByName("role");
        quality.active = false;
        faction.active = false;
        roleName.active = false;
        role.active = false;
        this._selectNum -= 1;
        this.view.factionNum.string = `${this._selectNum}/2`;
        this.view.qualityNum.string = `${this._selectNum}/2`;
        this._selectCards[index] = 0;
        this.reflashList();
    }

    reflashList() {
        // this.view.WJL.active = this._curData.mailList.length <= 0;
        this._roleCards = GameMgr.dataModalMgr.userInfo.getRoleCardByfaction(this._missionData.needCardFaction);
        this._roleCards.sort((a, b) => {
            return b.quality - a.quality;
        })
        this.listView.numItems = Math.ceil(this._roleCards.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._roleCards.slice(idx * 4, end);
        item.getComponent(RoleDispatch).setData(list, this._disCards);
    }

    //拉到底了
    onReflashRender() {

        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    initNetEvents() {
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.dispatch.addClick(() => {
            let index = this._selectCards.indexOf(0);
            if (index != -1) {
                MoveingTips.popUp("未派遣足够武将");
                return;
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.Dispatch, { id: this._missionData.dispatchId, cardIds: this._selectCards });
        }, this)
    }
    // update (dt) {}
}
