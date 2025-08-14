

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import UIConfig from "../../../UIConfig";
import ProductItem from "./ProductItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ProductListPop extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    btn_record: ButtonPlus = null;

    @property(ButtonPlus)
    btn_list: ButtonPlus = null;

    tradeType: number = 0;//2出售3求购
    isRelease:boolean = false;
    itemArr = [];
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        this.listView.numItems = this.itemArr.length;
    }
    public onShow(params: any): void {
        this.tradeType = params;
        // if (this.tradeType == 2) {
            this.itemArr = [];
            var itemArrId = [];
            if(!params) {
                params = GameMgr.dataModalMgr.userInfo.backPackInfo;
                this.isRelease = true;
            }
            // let backPackInfo = GameMgr.dataModalMgr.userInfo.backPackInfo;
            for(let i = 0; i < params.length; i++) {
                let item = params[i];
                let id :number = 0;

                let itemInfo = GameMgr.dataModalMgr.getItemInfoById(item.itemId || item.id);
                if(itemInfo.isTrading && itemArrId.indexOf(itemInfo.id) == -1) {
                    this.itemArr.push(itemInfo);
                    itemArrId.push(itemInfo.id);
                }
            }
            
        // }
    }
    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        this.btn_list.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_record.addClick(async () => {
            // this.onClose();
            console.log('btn_ok')
        }, this)


    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        this.itemArr[idx].isRelease = this.isRelease;
        item.getComponent(ProductItem).setData(this.itemArr[idx]);
    }
    //拉到底了
    onReflashRender() {
        // if (this.marketType == 3) {
        //     this.curPage += 1;
        //     this.sendTradeMsg();
            console.log('onReflashRender')
        // }

    }

    onClose() {
        this.closeSelf();
    }

    MarketBuySuccess() {

        
    }

    initNetEvents() {
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        // EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        // EventCenter.on(GameMessageID.GetQQQUN, this.GetQQQUNCallback, this);
        // EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);
    }

    // update (dt) {}
}
