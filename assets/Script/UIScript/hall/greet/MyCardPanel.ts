// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MyCardPanel_Auto from "../../../AutoScripts/MyCardPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MyCardPanel extends UIWindow {
    view: MyCardPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    @property([cc.SpriteFrame])
    cardTypeSpriteFrames: cc.SpriteFrame[] = Array<cc.SpriteFrame>(3);

    _curData = null;
    _type = 1;
    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MyCardInfo, { type: this._type });
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.FindMyCardRecord, {});
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityZero, false);
    }

    changeType(event) {
        let type = event.node._name[event.node._name.length - 1];
        this._type = type;
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.MyCardInfo, { type: this._type });
    }

    MyCardInfoCallback(data) {
        cc.log(data);
        this._curData = data.greetingCardList;
        this.reflashList();
    }

    SearchInfoCallback(data){
        cc.log(data)
        this._curData = data;
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = this._curData.length;
        if (this.listView.numItems <= 0) {
            this.view.emptyData.active = true;
        } else {
            this.view.emptyData.active = false;
        }
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        if (this._type == 1) {
            item.getChildByName("userName").getComponent(cc.Label).string = this._curData[idx].fromUserName+` (${this._curData[idx].fromUserNo})`;
        }
        if (this._type == 2) {
            item.getChildByName("userName").getComponent(cc.Label).string = this._curData[idx].toUserName+` (${this._curData[idx].toUserNo})`;
        }
        if (this._curData[idx].type == 0) {
            item.getChildByName("text").getComponent(cc.Label).string = "愿君招财进宝，日进斗金，财路亨通，福运相随。";
        }
        if (this._curData[idx].type == 1) {
            item.getChildByName("text").getComponent(cc.Label).string = "愿君诸事顺遂，无忧无愁，流年笑掷，万事如意。";
        }
        if (this._curData[idx].type == 2) {
            item.getChildByName("text").getComponent(cc.Label).string = "愿君阖家团圆，身体安康，岁岁无忧，福泽绵长。";
        }
        item.getComponent(cc.Sprite).spriteFrame = this.cardTypeSpriteFrames[this._curData[idx].type];
        item.getChildByName("item").getComponentInChildren(cc.Label).string = this._curData[idx].number;
        item.getChildByName("time").getComponent(cc.Label).string = this._curData[idx].sendTime;
    }

    //拉到底了
    onReflashRender() {
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)

        this.view.search.addClick(() => {
            let id = this.view.searchId.string;
            if (!id) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.MyCardInfo, { type: this._type });
                return;
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.SearchInfo, { type: this._type, page: 0, num: 50, userNo: id });
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.MyCardInfo, this.MyCardInfoCallback, this);
        EventCenter.on(GameMessageID.SearchInfo, this.SearchInfoCallback, this);
    }

}
