// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import WildPanel_Auto from "../../../AutoScripts/WildPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SectMgr } from "../../../Manager/SectMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";
import SectListItem from "./SectListItem";
import SectRankItem from "./SectRankItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SectRankPanel extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null

    @property(ListUtil)
    listView: ListUtil = null;

    @property(cc.Node)
    my_item: cc.Node = null

    curPageNum: number = 0;
    pageSize: number = 100;
    total: number = 0;
    rankList = [];
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this.sendListRanks();
    }

    start() {

    }

    listSectRank(msg: any) {

        if (this.rankList.length == 0) {
            this.rankList = msg.clanList;
        } else {
            for (let i = 0; i < msg.clanList.length; i++) {
                this.rankList.push(msg.clanList[i])
            }
        }
        this.total = msg.total;
        this.listView.numItems = this.rankList.length;


        // let data = {
        //     headImageUrl: SectMgr.ins.clan.clanAvatar,
        //     name: SectMgr.ins.clan.clanName,
        // }
        // this.my_item.getComponent(SectListItem).setData(data)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.LIST_SECT_RANK, this.listSectRank, this);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        // let msg = SectMgr.ins.rankList[idx];
        // let headImageUrl = "";
        // let clanName = "";
        // let clanId = 0;
        // if (msg.master) {
        //     headImageUrl = msg.master.masterAvatar;
        //     clanName = msg.clanName;
        //     clanId = msg.clanId;
        // }
        // let data = {
        //     headImageUrl: SectMgr.ins.clan.clanAvatar,
        //     name: clanName,
        //     clanId: clanId
        // }
        item.getComponent(SectRankItem).setData(this.rankList[idx],idx);
    }

    //拉到底了
    onReflashRender() {
        let isSend:boolean = false;
        if(this.rankList.length < this.total) {
            isSend = true;
        }

        if (isSend) {
            this.curPageNum += 1;
            this.sendListRanks();
        }

    }

    sendListRanks() {
        let data = {
            pageNum: this.curPageNum,
            pageSize: this.pageSize
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.LIST_SECT_RANK, data);
    }
    bindBtnEvents() {

        this.btn_exit.addClick(() => {
            this.closeSelf();
        }, this)

    }


    // update (dt) {}
}
