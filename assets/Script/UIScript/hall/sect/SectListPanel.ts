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
import SectListItemPanel from "./SectListItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SectListPanel extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null

    @property(ButtonPlus)
    btn_search: ButtonPlus = null

    @property(cc.EditBox)
    ebSearch: cc.EditBox = null

    @property(ListUtil)
    listView: ListUtil = null;

    @property(cc.Node)
    my_item: cc.Node = null
    members = [];
    curPageNum: number = 0;
    pageSize: number = 100;
    total: number = 0;

    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this.sendListSectMembers();
    }

    start() {

    }

    sendListSectMembers() {
        let data = {
            page: this.curPageNum,
            number: this.pageSize
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.LIST_SECT_MEMBERS, data);
    }
    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(SectListItem).setData(this.members[idx]);
    }

    //拉到底了
    onReflashRender() {
        let isSend: boolean = false;
        if (this.members.length < this.total) {
            isSend = true;
        }
        if (isSend) {
            this.curPageNum += 1;
            this.sendListSectMembers();
        }
    }
    listSectMembers(msg: any) {
        if (this.members.length == 0) {
            this.members = msg.members;
        } else {
            for (let i = 0; i < msg.members.length; i++) {
                this.members.push(msg.members[i])
            }
        }
        this.total = msg.total;
        this.listView.numItems = this.members.length;

        // let data = {
        //     headImageUrl: SectMgr.ins.clan.clanAvatar,
        //     name: SectMgr.ins.clan.clanName,
        // }
        let data = null;
        for (let i: number = 0; i < this.members.length; i++) {
            let sect = this.members[i];
            if (sect.userId == GameMgr.dataModalMgr.userInfo.userId) {
                data = sect;
                break;
            }
        }
        this.my_item.active = false;
        if (data) {
            this.my_item.active = true;
            this.my_item.getComponent(SectListItem).setData(data)
        }

    }

    onSearchResult(msg) {
        this.members = msg.members;
        this.total = msg.total;
        this.listView.numItems = this.members.length;
    }

    onUpdateNotice() {
        if (this.ebSearch.string.length <= 0) {
            this.curPageNum = 0
            this.members = []
            this.listView.numItems = 0
            this.sendListSectMembers()
        } else {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SECT_SEARCH, { userNo: this.ebSearch.string });
        }
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.LIST_SECT_MEMBERS, this.listSectMembers, this);
        EventCenter.on(GameMessageID.SECT_SEARCH, this.onSearchResult, this);
        EventCenter.on(GameMessageID.updateSectList, this.onUpdateNotice, this)
    }
    bindBtnEvents() {

        this.btn_exit.addClick(() => {
            this.closeSelf();
        }, this)

        this.btn_search.addClick(() => {
            this.onUpdateNotice()
        }, this)

    }


    // update (dt) {}
}
