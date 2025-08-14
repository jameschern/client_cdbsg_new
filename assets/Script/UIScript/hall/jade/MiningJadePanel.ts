// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MiningJadePanel_Auto from "../../../AutoScripts/MiningJadePanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import ItemJadeInfoPanel from "./ItemJadeInfoPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MiningJadePanel extends UIWindow {

    view: MiningJadePanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    // LIFE-CYCLE CALLBACKS:
    _jadeIndex = 0;
    _jadeInfo = null;
    _hoeIndex = 104;
    _hoeNumber = 1;
    _hoeMaxNumber = 1;
    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        this._jadeIndex = params.jadeIndex;
        this._jadeInfo = params.jadeInfo;
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        let mineTable = GameMgr.dataModalMgr.getMineTableByIndex(this._jadeIndex);
        this._curData = mineTable.reward;
        this.reflashList();
        cc.log(this._curData)
        // this.checkInfo();
        this.showHoe();
    }

    selectHoe(event) {
        let index = event.target._name.substring(6);
        this._hoeIndex = index;
        this.checkInfo();
    }

    checkInfo() {
        let count = GameMgr.dataModalMgr.userInfo.getItemCount(Number(this._hoeIndex));
        if (count <= 0) {
            this.view.addHoeNum.interactable = false;
            this.view.subHoeNum.interactable = false;
            this.view.mine.interactable = false;
            this.view.hoeNumber.string = "0";
        } else {
            this.view.addHoeNum.interactable = true;
            this.view.subHoeNum.interactable = true;
            this.view.mine.interactable = true;
            this.view.hoeNumber.string = "1";
        }
    }

    showHoe() {
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ id: this._jadeInfo.useItem, type: 1 });
        let count = GameMgr.dataModalMgr.userInfo.getItemCount(this._jadeInfo.useItem);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.Hoe);
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.Hoe.node.getComponentInChildren(cc.Sprite));
        this.view.Hoe.node.getComponentInChildren(cc.Label).string = count;
        if(count < this._jadeInfo.useNumber){
            this._hoeMaxNumber = count;
        }else{
            this._hoeMaxNumber = this._jadeInfo.useNumber;
        }

        if (count > 0) {
            this.view.addHoeNum.interactable = true;
            this.view.subHoeNum.interactable = true;
            this.view.mine.interactable = true;
            this.view.hoeNumber.string = "1";
            this.view.mineTimeTips.getComponent(cc.RichText).string = `<color=#ffc600>预计时间:</c> <color=#ffffff>${this._jadeInfo.hour}小时</c>`
        } else {
            this.view.addHoeNum.interactable = false;
            this.view.subHoeNum.interactable = false;
            this.view.mine.interactable = false;
            this.view.hoeNumber.string = "0";
            this.view.mineTimeTips.getComponent(cc.RichText).string = `<color=#FF0000>道具不足</c>`
        }
    }

    checkHoeNumber(add) {
        let num = Number(this.view.hoeNumber.string);
        if (add) {
            num = (num + 1) > this._hoeMaxNumber ? this._hoeMaxNumber : (num + 1);
        } else {
            num = (num - 1) < 1 ? 1 : (num - 1);
        }
        this.view.hoeNumber.string = num.toString();
        this._hoeNumber = num;
        this.view.mineTimeTips.getComponent(cc.RichText).string = `<color=#ffc600>预计时间:</c> <color=#ffffff>${this._jadeInfo.hour * num}小时</c>`
    }

    reflashList() {
        // this.listView.numItems = this._curData.output.length;
        this.listView.numItems = Math.ceil(this._curData.length / 5);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 5 + 5;
        let list = this._curData.slice(idx * 5, end);
        item.getComponent(ItemJadeInfoPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }


    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
        this.view.mine.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.JadeMining, { index: this._jadeIndex, itemId: this._hoeIndex, number: this._hoeNumber });
        }, this)

        this.view.addHoeNum.addClick(() => {
            this.checkHoeNumber(true);
        }, this)

        this.view.subHoeNum.addClick(() => {
            this.checkHoeNumber(false);
        }, this)
    }

    JadeMiningCallback(data) {
        MoveingTips.popUp("已派遣下属开采矿场，稍后查看进度吧");
        this.closeSelf();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.JadeMining, this.JadeMiningCallback, this);
    }

    // update (dt) {}
}
