// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ArenaPanel_Auto from "../../../AutoScripts/ArenaPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import Alert from "../../alert/Alert";
import MoveingTips from "../../alert/MoveingTips";
import { CombatType } from "../combat/CombatPanel";
import { ShopType } from "../shop/ShopPanel";
import ItemArenaRank from "./ItemArenaRank";
import ItemChallengeArena from "./ItemChallengeArena";

const { ccclass, property } = cc._decorator;

const ChallengeTokonItemId = 3;

@ccclass
export default class ArenaPanel extends UIWindow {

    view: ArenaPanel_Auto;
    // LIFE-CYCLE CALLBACKS:

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    _maxNumber = 0;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {

    }

    public onShow(params: any): void {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArenaPanel, {});
    }

    showMyRank() {
        let data = {
            userName: GameMgr.dataModalMgr.userInfo.userName,
            power: GameMgr.dataModalMgr.userInfo.curPower,
            score: this._curData.myScore,
            userHeadImg: GameMgr.dataModalMgr.userInfo.headUrl,
        }

        this.view.myRank.getComponent(ItemArenaRank).setData(data, this._curData.myRank);
    }

    reflashList() {
        // this.listView.numItems = Math.ceil(this._curData.length / 4);
        this.listView.numItems = this._curData.topList.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let end = idx * 4 + 4;
        // let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemArenaRank).setData(this._curData.topList[idx], idx);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    selectChallenge(id) {
        cc.log(id)

        FormMgr.open(UIConfig.CombatPanel, {
            combatType: CombatType.pvp,
            opponentId: id,
        })
    }
    ArenaPanelCallback(data) {
        cc.log(data);
        this._curData = data;
        this.reflashList();
        this.showMyRank();
        this.showMyOpponent();
        this.view.refresh.node.getComponentInChildren(cc.Label).string = data.refreshCount;
        this.view.tokenNumber.string = GameMgr.dataModalMgr.userInfo.getItemCount(ChallengeTokonItemId);
    }

    showMyOpponent() {
        this.view.challengeNode.getComponent(ItemChallengeArena).showItem(this._curData.myOpponent)
    }

    checkBuyTokenNumber(add) {
        let num = Number(this.view.buyNum.string) ? Number(this.view.buyNum.string) : 0;
        if (add) {
            num = (num + 1) > this._maxNumber ? this._maxNumber : (num + 1);
        } else {
            num = (num - 1) < 1 ? 1 : (num - 1);
        }
        this.view.buyNum.string = num.toString();
        this.showBuyCoinNumber();
    }

    showBuyCoinNumber() {
        let buyNum = Number(this.view.buyNum.string);
        this.view.goldNumber.string = `${this._curData.battleItemPrice * buyNum}/${GameMgr.dataModalMgr.userInfo.xianShi | 0}`;
    }

    RefreshOpponentCallback(data) {
        this._curData.myOpponent = data.myOpponent;
        this.showMyOpponent();
        this.view.refresh.node.getComponentInChildren(cc.Label).string = data.refreshCount;
    }

    refreshPanel(){
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArenaPanel, {});
    }

    ArenaBuyCallback(data) {
        cc.log(data);
        MoveingTips.popUp("购买成功");
        this.view.buyChallengeToken.active = false;
        this.view.tokenNumber.string = GameMgr.dataModalMgr.userInfo.getItemCount(ChallengeTokonItemId);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ArenaPanel, this.ArenaPanelCallback, this);
        EventCenter.on(GameMessageID.ArenaRefreshOpponent, this.RefreshOpponentCallback, this);
        EventCenter.on(GameMessageID.ArenaBuy, this.ArenaBuyCallback, this);
        EventCenter.on("changeArena", this.refreshPanel, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this);

        this.view.shop.addClick(() => {
            FormMgr.open(UIConfig.ShopPanel, { type: ShopType.pvpShop })
        }, this)

        this.view.records.addClick(async () => {
            // cc.log("记录")
            await FormMgr.open(UIConfig.ArenaRecordsPanel)
        }, this)

        this.view.reward.addClick(async () => {
            cc.log("奖励预览")
            await FormMgr.open(UIConfig.ArenaRewardsPanel, this._curData.myRank)
        }, this)

        this.view.tokenAdd.addClick(async () => {
            this.view.goldNumber.string = `${this._curData.battleItemPrice}/${GameMgr.dataModalMgr.userInfo.xianShi | 0}`;
            this._maxNumber = (GameMgr.dataModalMgr.userInfo.xianShi / this._curData.battleItemPrice) | 0;
            this.view.buyNum.string = "1";

            this.view.buyChallengeToken.active = true;
            // await Alert.popUp(3,"是否花费20元宝购买1个挑战令",()=>{
            //     cc.log("购买")
            // })
        }, this)

        this.view.addToken.addClick(() => {
            this.checkBuyTokenNumber(true)
        }, this)

        this.view.subToken.addClick(() => {
            this.checkBuyTokenNumber(false)
        }, this)

        this.view.closeBuy.addClick(() => {
            this.view.buyChallengeToken.active = false;
        }, this)

        this.view.sureBuy.addClick(() => {
            let num = Number(this.view.buyNum.string);
            if (num <= 0) {
                MoveingTips.popUp("请选择购买数量");
                return;
            }
            cc.log("购买挑战令")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArenaBuy, { number: num });
        }, this)

        this.view.refresh.addClick(() => {
            cc.log("刷新")
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.ArenaRefreshOpponent, {});
        }, this)
        
        this.view.description.addClick(() => {
            this.view.GameplayDescription.active = true;
        }, this)

        this.view.closeGameplayDescription.addClick(() => {
            this.view.GameplayDescription.active = false;
        }, this)
    }

    // update (dt) {}
}
