// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import PlayerInfoPanel_Auto from "../../../AutoScripts/PlayerInfoPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";
import ItemRole from "../role/ItemRole";
import RoleCard from "../summon/RoleCard";

const { ccclass, property } = cc._decorator;

@ccclass
export default class PlayerInfoPanel extends UIWindow {

    view: PlayerInfoPanel_Auto;
    // LIFE-CYCLE CALLBACKS:
    @property(ListUtil)
    listView: ListUtil = null;

    _roleCards;
    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_PLAYER_INFO, {});
    }

    start() {
    }



    showInfo() {
        this.view.playerGuild.string = this._curData.inviterNo;
        this.view.playerLv.string = `${GameMgr.dataModalMgr.userInfo.userLvInfo.lv}级`;
        this.view.playerName.string = GameMgr.dataModalMgr.userInfo.userName;

        this.view.playerPoint.string = `${GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint1} - ${GameMgr.dataModalMgr.userInfo.checkpointInfo.checkpoint2}`;
        this.view.playerPower.string = GameMgr.dataModalMgr.userInfo.curPower.toString();
        this.view.account.string = GameMgr.dataModalMgr.userInfo.userNo;

        this.view.labelQQ.string = GameMgr.dataModalMgr.userInfo.qq;
        this.view.labelWechat.string = GameMgr.dataModalMgr.userInfo.wx;

        this.view.nbLabel.string = GameMgr.dataModalMgr.userInfo.hb.toString();

        this.view.labelIncomeDay.string = this._curData.todayIncome;
        this.view.labelIncomeAll.string = this._curData.allIncome;

        this.view.labelFriendDay.string = this._curData.todayFriend;
        this.view.labelFriendAll.string = this._curData.allFriend;
        if (this._curData.isChannel) {
            this.view.applyChannel.node.getComponent(cc.Label).string = "已成为渠道";
        } else {
            this.view.applyChannel.node.getComponent(cc.Label).string = "申请成为渠道";
        }
    }

    reflashList() {
        // this.view.WJL.active = this._curData.mailList.length <= 0;
        this._roleCards = GameMgr.dataModalMgr.userInfo.roleCards;
        this._roleCards.sort((a, b) => {
            return b.power - a.power;
        })
        this.listView.numItems = Math.ceil(this._roleCards.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._roleCards.slice(idx * 4, end);
        for (let i = 0; i < item.childrenCount; ++i) {
            if (i < list.length) {
                item.children[i].getComponentInChildren(RoleCard).setData(list[i]);
                item.children[i].getComponent(ButtonPlus).addClick(() => {
                    // GameMgr.dataModalMgr.socketMar.send(GameMessageID.CardInfo, { cardId: list[i].cardId });
                }, item.children[i])
                item.children[i].active = true;
            } else {
                item.children[i].active = false;
            }

        }
    }

    //拉到底了
    onReflashRender() {

        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    ChangeSocialInfoCallback(data) {
        this.view.labelQQ.string = GameMgr.dataModalMgr.userInfo.qq;
        this.view.labelWechat.string = GameMgr.dataModalMgr.userInfo.wx;
    }

    GetPlayerInfoCallback(data) {
        this._curData = data;
        this.showInfo();
    }

    ApplyChannelCallback(data) {
        MoveingTips.popUp("申请已提交");
    }

    userHbChangeCallback() {
        this.view.nbLabel.string = GameMgr.dataModalMgr.userInfo.hb.toString();
    }

    ChangeNameCallback(data) {
        MoveingTips.popUp("修改成功");
        GameMgr.dataModalMgr.userInfo.changeUserName(data);
        this.view.playerName.string = GameMgr.dataModalMgr.userInfo.userName;
        FormMgr.close(UIConfig.ChangeNamePanel);
    }

    changeUserNo() {
        this.view.account.string = GameMgr.dataModalMgr.userInfo.userNo;
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ChangeSocialInfo, this.ChangeSocialInfoCallback, this);
        EventCenter.on(GameMessageID.GET_PLAYER_INFO, this.GetPlayerInfoCallback, this);
        EventCenter.on(GameMessageID.ApplyChannel, this.ApplyChannelCallback, this);
        EventCenter.on(GameMessageID.ChangeName, this.ChangeNameCallback, this);
        EventCenter.on("userHbChange", this.userHbChangeCallback, this);
        EventCenter.on("changeUserNo", this.changeUserNo, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.set.addClick(() => {
            cc.log("设置")
            FormMgr.open(UIConfig.SetingPanel);
        }, this)

        this.view.editCards.addClick(() => {
            cc.log("编辑队伍")
            this.view.editCardsList.active = true;
            this.reflashList();
        }, this)

        this.view.editCardsList.getComponent(ButtonPlus).addClick(() => {
            this.view.editCardsList.active = false;
        }, this)

        this.view.share.addClick(() => {
            cc.log("分享")
            FormMgr.open(UIConfig.SharePanel);
        }, this)

        this.view.cj.addClick(() => {
            FormMgr.open(UIConfig.AchievementsPanel);
        }, this)

        this.view.hb.addClick(() => {
            FormMgr.open(UIConfig.RedPacketPanel);
        }, this)

        this.view.applyChannel.addClick(() => {
            // cc.sys.openURL("https://www.baidu.com/");

            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ApplyChannel, {});
        }, this)

        this.view.changeNameBtn.addClick(() => {
            FormMgr.open(UIConfig.ChangeNamePanel);
        }, this)

        this.view.buyNumber.addClick(() => {
            FormMgr.open(UIConfig.BuyGoodNumberPanel);
        }, this)

        this.view.copyUserNo.addClick(() => {
            NativeMgr.copyTxt(GameMgr.dataModalMgr.userInfo.userNo);
        }, this)

    }

    // update (dt) {}
}
