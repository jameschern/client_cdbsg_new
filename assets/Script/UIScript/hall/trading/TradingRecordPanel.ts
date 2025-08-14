// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import TradingPanel_Auto from "../../../AutoScripts/TradingPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import CocosHelper from "../../../Utils/CocosHelper";
import { ItemSpecies } from "../item/ItemInfo";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TradingRecordPanel extends UIWindow {

    view: TradingPanel_Auto;

    @property([cc.SpriteFrame])
    recordTypeSpriteFrame: cc.SpriteFrame[] = Array<cc.SpriteFrame>(2);

    @property(ListUtil)
    listView: ListUtil = null;

    _curData = null;
    _curPage = 0;
    _pageNum = 20;

    _isEnd = false;

    // LIFE-CYCLE CALLBACKS:

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
        this.getTradingRecordInfo();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
    }

    getTradingRecordInfo() {
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetTradingRecord, { page: this._curPage, num: this._pageNum });
    }

    GetTradingRecordCallback(data) {
        cc.log(data)
        // 1购买  2卖出
        if (!this._curData) {
            this._curData = data;
            if (data.myRecord.length <= 0) {
                this._isEnd = true;
            }
        } else {
            if (data.myRecord.length > 0) {
                this._curData.myRecord = this._curData.myRecord.concat(data.myRecord);
            } else {
                this._isEnd = true;
            }
        }
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = this._curData.myRecord.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath({ id: this._curData.myRecord[idx].itemId, type: ItemSpecies.material });
        let itemNode = item.getChildByName("item");
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, itemNode.getComponent(cc.Sprite));
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, itemNode.getComponentInChildren(cc.Sprite));
        itemNode.getComponentInChildren(cc.Label).string = this._curData.myRecord[idx].itemNumber;
        item.getChildByName("priceNode").getComponentInChildren(cc.Label).string = this._curData.myRecord[idx].amount;
        item.getChildByName("time").getComponent(cc.Label).string = this._curData.myRecord[idx].createTime;
        if (this._curData.myRecord[idx].type == 1) {
            item.getChildByName("type").getComponent(cc.Sprite).spriteFrame = this.recordTypeSpriteFrame[0];
            item.getChildByName("type").getComponentInChildren(cc.Label).string = "购买";
        }
        if (this._curData.myRecord[idx].type == 2) {
            item.getChildByName("type").getComponent(cc.Sprite).spriteFrame = this.recordTypeSpriteFrame[1];
            item.getChildByName("type").getComponentInChildren(cc.Label).string = "出售";
        }
    }

    //拉到底了
    onReflashRender() {
        if (this._isEnd) return;
        this._curPage += 1;
        this.getTradingRecordInfo();
    }

    bindBtnEvents() {
        this.view.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GetTradingRecord, this.GetTradingRecordCallback, this);
    }

    // update (dt) {}
}
