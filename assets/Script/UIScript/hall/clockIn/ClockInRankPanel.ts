
import ClockInRankPanel_Auto from "../../../AutoScripts/ClockInRankPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import ClockInRankItem from "./ClockInRankItem";


const { ccclass, property } = cc._decorator;

@ccclass
export default class ClockInRankPanel extends UIWindow {
    view: ClockInRankPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    private _curData: any;
    private currentPeriods = 0
    private page: number = 0
    private num: number = 10

    onLoad(): void {
        this.bindBtnEvents();
        this.initNetEvents();
    }
    public onShow(params: any): void {
        this.currentPeriods = params
    }

    start(): void {
        this.getRankInfo()
    }
    getRankInfo() {
        let data = {
            curPage: this.page,
            pageSize: this.num,
            periods: this.currentPeriods
        }
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.CLOCK_IN_RANK, data);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.CLOCK_IN_RANK, this.getRankInfoBack, this);
    }

    //拉到底了
    onReflashRender() {
        if (this.page == 0 && this._curData.length >= this.num) {
            this.page += 1;
            this.getRankInfo()
        } else {
            if (this._curData.length >= this.num * this.page) {
                this.page += 1;
                this.getRankInfo();
            }
        }

    }

    bindBtnEvents() {
        this.view.btn_close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    getRankInfoBack(data: any) {
        this._curData = data;
        this.view.my.active = data.hasInBang
        if (data.hasInBang) {
            this.view.lb_my_nick.string = data.mydata.name
            this.view.lb_my_rank.string = data.mydata.index;
            this.view.lb_my_get.string = data.mydata.cuMoney
            this.view.lb_my_pay.string = data.mydata.dzMoney
        }
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = this._curData.list.length
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(ClockInRankItem).setData(this._curData.list[idx], idx + 1);
    }

    closeIt() {
        this.closeSelf();
    }

}
