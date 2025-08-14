// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SmithyPanel_Auto from "../../../AutoScripts/SmithyPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { EquipPos, ItemSpecies } from "../item/ItemInfo";
import SmithyItemInfo from "./SmithyItemInfo";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SmithyPanel extends UIWindow {

    view: SmithyPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;
    // LIFE-CYCLE CALLBACKS:

    _equipType = EquipPos.weapon;
    _curData = null;
    _maxNumber = 0;
    _selectEquId = 0;
    _needEquId = 0;
    _needCoin = 0;
    _needNumber = 0;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
    }

    start() {
        this.view.needNode.active = false;
        this.view.resultNode.active = false;
        this.view.add.interactable = false;
        this.view.sub.interactable = false;
        this._curData = GameMgr.dataModalMgr.getEquipSynListByPos(this._equipType);
        this.reflashList()
    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.slice(idx * 4, end);
        item.getComponent(SmithyItemInfo).setData(list);
    }

    //拉到底了
    onReflashRender() {
        // if (this._serch) {
        //     this.getSerchMails();
        // } else {
        //     this.getMailInfo();
        // }
    }

    changeEquipType(target, event) {
        this._equipType = target.node._name.slice(target.node._name.length - 1, target.node._name.length);
        this._curData = GameMgr.dataModalMgr.getEquipSynListByPos(this._equipType);
        this.reflashList()
    }

    changeCraftNum(add) {

        let num = Number(this.view.num.string) ? Number(this.view.num.string) : 0;

        if (add) {
            num = (num + 1) > this._maxNumber ? this._maxNumber : (num + 1);
        } else {
            num = (num - 1) < 0 ? 0 : (num - 1);
        }
        this.view.num.string = num.toString();
        this.showNeedCoin();
    }

    showNeedCoin() {

        let curNumber = GameMgr.dataModalMgr.userInfo.getEquipCount(this._needEquId);

        this.view.needCoin.string = `${this._needCoin * Number(this.view.num.string)}/${GameMgr.dataModalMgr.userInfo.lingShi}`;
        this.view.needCoin.node.color = GameMgr.dataModalMgr.userInfo.lingShi >= this._needCoin * Number(this.view.num.string) ? cc.color(255, 255, 255) : cc.color(255, 0, 0);
        this.view.needNum.string = `${curNumber} / ${this._needNumber}`;

    }

    selectEquip(data) {

        this._selectEquId = data.equId;
        this._needEquId = data.needEquId;
        this._needCoin = data.needCoin;
        this._needNumber = data.needNumber;

        let equipInfo = GameMgr.dataModalMgr.getEquipInfoById(data.equId);
        CocosHelper.setItemIcon(`Equip/equip_${equipInfo.icon}`, this.view.resultItem);
        CocosHelper.setItemIcon(`ItemQuality/${equipInfo.quality}`, this.view.resultQuality);
        for (let j = 0; j < this.view.resultStarNode.childrenCount; ++j) {
            if (j < equipInfo.starLv) {
                this.view.resultStarNode.children[j].active = true;
            } else {
                this.view.resultStarNode.children[j].active = false;
            }
        }

        let needInfo = GameMgr.dataModalMgr.getEquipInfoById(data.needEquId);
        CocosHelper.setItemIcon(`Equip/equip_${needInfo.icon}`, this.view.needItem);
        CocosHelper.setItemIcon(`ItemQuality/${needInfo.quality}`, this.view.needQuality);
        for (let j = 0; j < this.view.needStarNode.childrenCount; ++j) {
            if (j < needInfo.starLv) {
                this.view.needStarNode.children[j].active = true;
            } else {
                this.view.needStarNode.children[j].active = false;
            }
        }

        let curNumber = GameMgr.dataModalMgr.userInfo.getEquipCount(this._needEquId);
        this._maxNumber = (curNumber / this._needNumber) | 0;
        if (curNumber >= this._needNumber) {
            this.view.add.interactable = true;
            this.view.sub.interactable = true;
            this.view.num.string = "1";

        } else {
            this.view.add.interactable = false;
            this.view.sub.interactable = false;
            this.view.num.string = "0";
        }

        this.showNeedCoin();
        this.view.needQuality.node.getComponent(ButtonPlus).addClick(() => {
            FormMgr.open(UIConfig.ItemInfo, {
                id: this._needEquId,
                type: ItemSpecies.equip,
                onlyShow: true,
            })
        }, this)
        this.view.resultQuality.node.getComponent(ButtonPlus).addClick(() => {
            FormMgr.open(UIConfig.ItemInfo, {
                id: this._selectEquId,
                type: ItemSpecies.equip,
                onlyShow: true,
            })
        }, this)

        this.view.needNode.active = true;
        this.view.resultNode.active = true;
    }

    SynCallback(data) {
        MoveingTips.popUp("装备合成成功");
        this.view.needCoin.string = "";
        this.view.needNode.active = false;
        this.view.resultNode.active = false;
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.Syn, this.SynCallback, this);
    }
    bindBtnEvents() {

        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.craft.addClick(() => {
            if (Number(this.view.num.string) <= 0) {
                MoveingTips.popUp("材料不足，无法合成");
                return;
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.Syn, { equId: this._selectEquId, num: Number(this.view.num.string) });
        }, this)

        this.view.add.addClick(() => {
            this.changeCraftNum(true);
        }, this)

        this.view.sub.addClick(() => {
            this.changeCraftNum(false);
        }, this)

        this.view.max.addClick(() => {
            this.view.num.string = this._maxNumber.toString();
            this.showNeedCoin();
        }, this)

    }
    // update (dt) {}
}
