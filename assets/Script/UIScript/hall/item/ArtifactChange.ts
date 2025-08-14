// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ArtifactChange_Auto from "../../../AutoScripts/ArtifactChange_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import ItemArtifactChange from "./ItemArtifactChange";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ArtifactChange extends UIWindow {

    view: ArtifactChange_Auto;

    @property(ListUtil)
    listView: ListUtil = null;
    // LIFE-CYCLE CALLBACKS:
    _curData = null;
    _cardId = 0;
    _id = 0;
     onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this._cardId = params.cardId;
        this._id = params.id;
    }


    start() {
        let cardInfo = GameMgr.dataModalMgr.getCardInfoById(this._cardId);
        cc.log(cardInfo.artifactId)
        this._curData = GameMgr.dataModalMgr.userInfo.getBackpackArtifactById(cardInfo.artifactId);
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ItemArtifactChange).setData(this._curData[idx], this._id);
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    ArtifactUpCallback(data) {
        this.closeSelf();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.ArtifactUp, this.ArtifactUpCallback, this);
    }

    // update (dt) {}
}
