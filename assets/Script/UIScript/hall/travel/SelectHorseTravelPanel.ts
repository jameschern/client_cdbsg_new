// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SelectHorseTravelPanel extends UIWindow {


    // LIFE-CYCLE CALLBACKS:
    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetHorseList, {});
    }

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, true);
    }

    start() {

    }

    reflashList() {
        this.listView.numItems = Math.ceil(this._curData.length / 6);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let end = idx * 6 + 6;
        let list = this._curData.slice(idx * 6, end);

        for (let i = 0; i < item.childrenCount; ++i) {
            if (i < list.length) {
                let info = GameMgr.dataModalMgr.getHorseTableByIndex(list[i].petId);
                CocosHelper.setItemIcon(`ItemQuality/${info.quality}`, item.children[i].getComponent(cc.Sprite));
                CocosHelper.setItemIcon(`Items/${info.pic}`, item.children[i].getComponentInChildren(cc.Sprite));
                item.children[i].getComponent(ButtonPlus).addClick(() => {
                    EventCenter.emit("selectHorseTravel", info);
                }, this)
                item.children[i].active = true;
            } else {
                item.children[i].active = false;
            }
        }
    }

    //拉到底了
    onReflashRender() {
    }

    GetHorseListCallback(data) {
        this._curData = data;
        this.reflashList();
    }

    bindBtnEvents() {
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.GetHorseList, this.GetHorseListCallback, this);
    }

    // update (dt) {}
}
