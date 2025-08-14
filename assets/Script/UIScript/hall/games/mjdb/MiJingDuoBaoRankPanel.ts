// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BattleRoyaleRankPanel_Auto from "../../../../AutoScripts/BattleRoyaleRankPanel_Auto";
import ButtonPlus from "../../../../Common/Components/ButtonPlus";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import CocosHelper from "../../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MiJingDuoBaoRankPanel extends UIWindow {

    view: BattleRoyaleRankPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    gameId: number = 1
    _rankType = 1;
    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.dtsRank, { gameId: this.gameId, type: this._rankType });
    }

    public onShow(params: any): void {
        this.gameId = params.gameId || 1
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    changeRankType(t: cc.Toggle, event) {
        // console.log(t.node.name,event)
        this._rankType = parseInt(t.node.name)
        // this._rankType = event.node._name.slice(event.node._name.length - 1, event.node._name.length);

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.dtsRank, { gameId: this.gameId, type: this._rankType });
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }
    rates: string[] = ["0.5%", "0.4%", "0.3%", "0.2%", "0.2%", "0.2%", "0.2%", "0.2%", "0.2%", "0.2%"]
    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getChildByName("rank").getComponent(cc.Label).string = (idx + 1).toString()
        let headImg = item.getChildByName("head");
        CocosHelper.loadImage(this._curData[idx].userHeadImg, headImg.getComponent(cc.Sprite));
        item.getChildByName("nick").getComponent(cc.Label).string = this._curData[idx].userName;
        item.getChildByName("get").getComponent(cc.Label).string = this._curData[idx].score;
        let use = item.getChildByName("use")
        if (idx < 10) {
            use.active = true
            use.getComponent(cc.Label).string = this.rates[idx]
        } else {
            use.active = false
        }
    }


    //拉到底了
    onReflashRender() {
    }

    showMyRankInfo(rank, score, use) {
        this.view.myRankNode.getChildByName("rank").getComponent(cc.Label).string = rank > 0 ? rank : "";
        let headImg = this.view.myRankNode.getChildByName("head");
        CocosHelper.loadImage(GameMgr.dataModalMgr.userInfo.headUrl, headImg.getComponent(cc.Sprite));
        this.view.myRankNode.getChildByName("nick").getComponent(cc.Label).string = GameMgr.dataModalMgr.userInfo.userName;
        this.view.myRankNode.getChildByName("get").getComponent(cc.Label).string = score;
        this.view.myRankNode.getChildByName("use").getComponent(cc.Label).string = use;
        let useN = this.view.myRankNode.getChildByName("use")
        if (rank < 10 && rank >= 0) {
            useN.active = true
            useN.getComponent(cc.Label).string = this.rates[rank - 1]
        } else {
            useN.active = false
        }
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    GetFlipCardRankInfoCallback(data) {
        this._curData = data.rankList;
        this.reflashList();
        this.showMyRankInfo(data.myRank, data.myScore, 0);
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.dtsRank, this.GetFlipCardRankInfoCallback, this);
    }

    // update (dt) {}
}
