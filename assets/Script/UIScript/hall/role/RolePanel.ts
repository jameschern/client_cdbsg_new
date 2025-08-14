// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RolePanel_Auto from "../../../AutoScripts/RolePanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import ItemRole from "./ItemRole";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RolePanel extends UIFixed {

    @property(ListUtil)
    listView: ListUtil = null;

    view: RolePanel_Auto;

    _faction = 0;

    // LIFE-CYCLE CALLBACKS:

    private _curData: any;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {

    }

    public onShow(params: any): void {
        this._faction = CocosHelper.getContenerindex(this.view.ToggleContainer);
        if (Number(this._faction) == 0) {
            this._curData = GameMgr.dataModalMgr.userInfo.roleCards;
        } else {
            this._curData = GameMgr.dataModalMgr.userInfo.getRoleCardByfaction(Number(this._faction))
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.CodeX, { factions: this._faction });
    }

    changeFactions(evnet) {
        let index = evnet.node._name[evnet.node._name.length - 1];
        this._faction = index;
        this.listView.numItems = 0;
        if (Number(index) == 0) {
            this._curData = GameMgr.dataModalMgr.userInfo.roleCards;
        } else {
            this._curData = GameMgr.dataModalMgr.userInfo.getRoleCardByfaction(Number(index))
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.CodeX, { factions: this._faction });
    }

    bindBtnEvents() {
        this.view.Close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.splitCard.addClick(() => {
            FormMgr.open(UIConfig.SplitCardPanel);
        }, this)

        this.view.tj.addClick(()=>{
            FormMgr.open(UIConfig.RoleCodexPanel);
        },this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.CodeX, this.RoleInfoCallback, this);
        EventCenter.on(GameMessageID.CardInfo, this.CardInfoCallback, this);
        EventCenter.on("UpdateCardsInfo", this.UpdateCardsInfo, this);
    }

    UpdateCardsInfo() {
        if (Number(this._faction) == 0) {
            this._curData = GameMgr.dataModalMgr.userInfo.roleCards;
        } else {
            this._curData = GameMgr.dataModalMgr.userInfo.getRoleCardByfaction(Number(this._faction))
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.CodeX, { factions: this._faction });
    }

    RoleInfoCallback(data) {
        // this._curData = data.cardList;
        this.view.cardMaxCount.string = `武将数量:${this._curData.length}/${data.maxCount}`;
        this.reflashList();
    }

    async CardInfoCallback(data) {
        await FormMgr.open(UIConfig.RoleInfoPanel, data);
    }

    reflashList() {
        this._curData.sort((a, b) => {
            if (a.isDeploy != b.isDeploy) {
                return b.isDeploy - a.isDeploy
            }
            return b.power - a.power;
        })
        this.listView.numItems = Math.ceil(this._curData.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemRole).setData(list);
    }

    //拉到底了
    onReflashRender() {

        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }



    // update (dt) {}
}
