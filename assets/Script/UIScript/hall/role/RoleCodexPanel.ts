// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import RoleCodexPanel_Auto from "../../../AutoScripts/RoleCodexPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import ItemRoleCodexPanel from "./ItemRoleCodexPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleCodexPanel extends UIWindow {

    view: RoleCodexPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _faction = 0;
    _allData = null;
    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this._allData = GameMgr.dataModalMgr.getCardTable();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this.showRole();
    }

    changeFactions(evnet) {
        let index = evnet.node._name[evnet.node._name.length - 1];
        this._faction = index;
        this.showRole();
    }

    showRole(){
        if(this._faction == 0){
            this._curData = this._allData;
        }else{
            this._curData = [];
            for(let i = 0; i < this._allData.length;++i){
                if(this._allData[i].factions == this._faction){
                    this._curData.push(this._allData[i]);
                }
            }
        }
        this.reflashList();
    }

    reflashList() {
        this._curData.sort((a, b) => {
            return b.quality - a.quality;
        })
        this.listView.numItems = Math.ceil(this._curData.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemRoleCodexPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }


    initNetEvents() {
        // EventCenter.on(GameMessageID.CodeX, this.RoleInfoCallback, this);
    }

    // update (dt) {}
}
