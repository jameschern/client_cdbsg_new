

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import LingShiRecordItem from "./LingShiRecordItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LingShiRecord extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(cc.Toggle)
    get_record: cc.Toggle = null;

    @property(cc.Toggle)
    use_record: cc.Toggle = null;

    @property(cc.Label)
    title: cc.Label = null;

    @property(cc.Label)
    ltitle: cc.Label = null;
    @property(cc.Label)
    ltitle2: cc.Label = null;

    @property(cc.Label)
    rtitle: cc.Label = null;
    @property(cc.Label)
    rtitle2: cc.Label = null;

    logInfo = [];
    type: number = 1;
    capitalType: number = 0;
    // LIFE-CYCLE CALLBACKS:
    page: number = 0;
    num: number = 10;
    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.sendPropertyInfo();
    }

    public onShow(params: any): void {
        this.capitalType = params;
        let title = ''
        switch (this.capitalType) {
            case 1:
                title = '灵石'
                break
            case 2:
                title = '仙石'
                break
            case 3:
                title = '神石' 
                break
            case 4:
                title = '转赠'
                this.ltitle2.string = this.ltitle.string = '转入记录'
                this.rtitle2.string = this.rtitle.string = '转出记录'
                break
        }
        this.title.string = `${title}记录`
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        if(this.capitalType != 4){
            this.logInfo[idx].itemId = this.capitalType;
        }
        item.getComponent(LingShiRecordItem).setData(this.logInfo[idx],this.capitalType ,this.type);
    }
    //拉到底了
    onReflashRender() {
        if (this.page == 0 && this.logInfo.length >= this.num) {
            this.page += 1;
            this.sendPropertyInfo();
        } else {
            if (this.logInfo.length >= this.num * this.page) {
                this.page += 1;
                this.sendPropertyInfo();
            }
        }

        // if(this.marketType == 3 && MarketMgr.ins.storesList[this.marketType].length >= this.pageNumber) {
        //     this.curPage += 1;
        //     this.sendTradeMsg();
        //     console.log('onReflashRender')
        // } 

    }
    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
        }, this)

        this.get_record.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.page = 0
            this.type = 1;
            this.sendPropertyInfo();
        }, this)

        this.use_record.node.on("click", () => {
            SoundMgr.inst.playEffect("Sounds/clickbtn");
            this.page = 0
            this.type = 2;
            this.sendPropertyInfo();
        }, this)


    }

    sendPropertyInfo() {
        if (this.capitalType != 4) {
            let data = {
                capitalType: this.capitalType,
                page: this.page,
                num: this.num,
                type: this.type
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.PROPERTY_INFO, data);
        } else {
            let data = {
                page: this.page,
                size: this.num,
                type: this.type == 1 ? 2 : 1
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TRANS_CURRENCY_RECORD, data);
        }
    }

    onClose() {
        this.closeSelf();
    }
    onLingShiRecord(msg: any) {
        if (this.page == 0) {
            this.logInfo = msg.logInfo;
        } else {
            for (let i: number = 0; i < msg.logInfo.length; i++) {
                this.logInfo.push(msg.logInfo[i]);
            }
        }

        this.listView.numItems = this.logInfo.length;
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.PROPERTY_INFO, this.onLingShiRecord, this);
        EventCenter.on(GameMessageID.TRANS_CURRENCY_RECORD, this.onLingShiRecord, this);
    }

    // update (dt) {}
}
