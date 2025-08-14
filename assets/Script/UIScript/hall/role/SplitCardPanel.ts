// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SplitCardPanel_Auto from "../../../AutoScripts/SplitCardPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import Alert from "../../alert/Alert";
import MoveingTips from "../../alert/MoveingTips";
import RoleCard from "../summon/RoleCard";
import ItemSplitCardPanel from "./ItemSplitCardPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SplitCardPanel extends UIWindow {

    view: SplitCardPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    _allData = null;
    _faction = 0;

    _selectCardId = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    _update = false;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        this._allData = GameMgr.dataModalMgr.userInfo.roleCards.sort((a, b) => {
            return a.quality - b.quality;
        });
        this._curData = this._allData.filter(item => item.isDeploy == 0);
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
        this.reflashList();
    }

    selectCard(data) {
        let index = this._selectCardId.indexOf(data.id);
        if (index < 0) {
            let i = this._selectCardId.indexOf(0);
            if (i == -1) {
                return false;
            }
            this._selectCardId[i] = data.id;
            this.view.selectInfo.children[i].getComponent(RoleCard).setData(data);
            this.view.selectInfo.children[i].active = true;
            return true;
        } else {
            this._selectCardId[index] = 0;
            this.view.selectInfo.children[index].active = false;
            return false;
        }
    }

    changeFactions(evnet) {
        let index = evnet.node._name[evnet.node._name.length - 1];
        this._faction = index;
        this._curData = [];
        if (this._faction == 0) {
            this._curData = this._allData;
        } else {
            for (let i = 0; i < this._allData.length; ++i) {
                let info = GameMgr.dataModalMgr.getCardInfoById(this._allData[i].cardId);
                if (info.factions == this._faction) {
                    this._curData.push(this._allData[i]);
                }
            }
        }
        this.reflashList();
    }

    reflashList() {
        // this._curData = GameMgr.dataModalMgr.userInfo.roleCards;
        // this._curData.sort((a, b) => {
        //     return a.quality - b.quality;
        // })
        this.listView.numItems = Math.ceil(this._curData.length / 4);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 4 + 4;
        let list = this._curData.slice(idx * 4, end);
        item.getComponent(ItemSplitCardPanel).setData(list, this._selectCardId);
    }

    //拉到底了
    onReflashRender() {
    }

    SplitCardCallback(data) {
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
        GameMgr.dataModalMgr.userInfo.removeRoleCardById(this._selectCardId);
        this._allData = GameMgr.dataModalMgr.userInfo.roleCards.sort((a, b) => {
            return a.quality - b.quality;
        });
        this._curData = [];
        if (this._faction == 0) {
            this._curData = this._allData;
        } else {
            for (let i = 0; i < this._allData.length; ++i) {
                let info = GameMgr.dataModalMgr.getCardInfoById(this._allData[i].cardId);
                if (info.factions == this._faction) {
                    this._curData.push(this._allData[i]);
                }
            }
        }
        this.reflashList();
        this._selectCardId = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        for (let i = 0; i < this._selectCardId.length; ++i) {
            this.view.selectInfo.children[i].active = false;
        }
        this._update = true
    }

    onClickSelect(data) {
        let index = this._selectCardId.indexOf(data.id);
        if (index < 0) {
            let i = this._selectCardId.indexOf(0);
            if (i == -1) {
                return false;
            }
            this._selectCardId[i] = data.id;
            this.view.selectInfo.children[i].getComponent(RoleCard).setData(data);
            this.view.selectInfo.children[i].active = true;
            return true;
        }
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.SplitCard, this.SplitCardCallback, this);
    }
    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
            if (this._update) {
                EventCenter.emit("UpdateCardsInfo");
            }
        }, this);

        this.view.onClickSelect.addClick(() => {
            let bool = false;
            let index = this._selectCardId.indexOf(0);
            if (index < 0) {
                MoveingTips.popUp("每次最多可选择10名武将");
                return;
            }
            for (let i = 0; i < this._curData.length; ++i) {
                index = this._selectCardId.indexOf(0);
                if (index >= 0) {
                    if (this._curData[i].quality < 5 && !this._curData[i].isDeploy) {
                        this.onClickSelect(this._curData[i]);
                        bool = true;
                    }
                }
            }
            this.reflashList();

            if (!bool) {
                MoveingTips.popUp("当前没有低阶武将，需手动分解");
                return;
            }
        }, this)

        this.view.split.addClick(() => {
            cc.log("分解");
            let arr = [];
            for (let i = 0; i < this._selectCardId.length; ++i) {
                if (this._selectCardId[i] != 0) {
                    arr.push(this._selectCardId[i]);
                }
            }
            if (arr.length == 0) {
                MoveingTips.popUp("请选择要分解的卡牌");
                return;
            }

            Alert.popUp(0, "是否确定分解当前选中武将", (bool) => {
                if (bool) {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.SplitCard, { cardIds: arr });
                }
            })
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
