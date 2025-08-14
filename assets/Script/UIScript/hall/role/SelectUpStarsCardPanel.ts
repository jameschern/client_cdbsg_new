// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SelectUpStarsCardPanel_Auto from "../../../AutoScripts/SelectUpStarsCardPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import MoveingTips from "../../alert/MoveingTips";
import ItemSelectUpStarsCardPanel from "./ItemSelectUpStarsCardPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SelectUpStarsCardPanel extends UIWindow {

    view: SelectUpStarsCardPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    // LIFE-CYCLE CALLBACKS:

    _curData = null;
    _curId = 0;
    _selectCardId = [];
    _cards = [];
    _selectNum = 0;
    _selectIndex = 0;
    onLoad() {
        this.bindBtnEvents();
    }

    public onShow(params: any): void {
        this._curData = params.data;
        this._curId = params.id;
        this._selectIndex = params.index;
        if (params.select) {
            this._selectCardId = params.select;
            this._selectNum = params.select[params.index].length;
        }
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this.reflashList();
    }

    selectCard(id) {
        let index = this._selectCardId[this._selectIndex].indexOf(id);
        if (index < 0) {
            if (this._selectNum == this._curData.number) {
                MoveingTips.popUp("选择数量已满");
                return 2;
            }
            this._selectCardId[this._selectIndex].push(id);
            this._selectNum++;
            this.view.tips.string = `已选择:${this._selectNum}/${this._curData.number}`;
            return 0;
        } else {
            this._selectCardId[this._selectIndex].splice(index, 1)
            this._selectNum--;
            this.view.tips.string = `已选择:${this._selectNum}/${this._curData.number}`;
            return 1;
        }

    }

    getSelectCards() {
        return this._selectCardId[this._selectIndex];
    }

    reflashList() {
        let roleCards = GameMgr.dataModalMgr.userInfo.roleCards;
        if (this._curData.cardId) {
            for (let i = 0; i < roleCards.length; ++i) {
                if(roleCards[i].isDeploy){
                    continue;
                }
                let selectCards = this._selectCardId[1].concat(this._selectCardId[2], this._selectCardId[3]);
                let bool = selectCards.indexOf(roleCards[i].id);
                if (roleCards[i].cardId == this._curData.cardId && roleCards[i].star == this._curData.star && roleCards[i].id != this._curId && bool < 0) {
                    this._cards.push(roleCards[i]);
                }
            }
        } else {
            let selectCards = [];
            for (let i = 0; i < this._selectCardId.length; ++i) {
                if (i == this._selectIndex) {
                    continue;
                }
                selectCards = selectCards.concat(this._selectCardId[i]);
            }
            cc.log(selectCards)
            for (let i = 0; i < roleCards.length; ++i) {
                if(roleCards[i].isDeploy){
                    continue;
                }
                let cardInfo = GameMgr.dataModalMgr.getCardInfoById(roleCards[i].cardId);
                let bool = selectCards.indexOf(roleCards[i].id);
                if (cardInfo.quality == this._curData.quality && cardInfo.factions == this._curData.faction && roleCards[i].id != this._curId && bool < 0) {
                    this._cards.push(roleCards[i]);
                }
            }
        }
        this.view.tips.string = `已选择:${this._selectNum}/${this._curData.number}`;
        this.listView.numItems = Math.ceil(this._cards.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._cards.slice(idx * 4, end);
        item.getComponent(ItemSelectUpStarsCardPanel).setData(list);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.select.addClick(() => {
            cc.log("选取");
            EventCenter.emit("selectUpStarsCards", { cards: this._selectCardId[this._selectIndex], index: this._selectIndex })
            this.closeSelf();
        }, this)
    }

    // update (dt) {}
}
