
import RankPanel_Auto from "../../../AutoScripts/RankPanel_Auto";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIFixed, UIWindow } from "../../../Common/UIForm";
import { AdMgr } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import ItemRank from "./ItemRank";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RankPanel extends UIWindow {
    view: RankPanel_Auto;

    @property(ListUtil)
    listView: ListUtil = null;

    private rank_type: any = 9;
    private _curData: any;

    private _rankLingQi: any;
    private _rankFriends: any;
    private _nextLingQiReflashTime: number = 0;
    private _nextFriendsReflashTime: number = 0;

    onLoad(): void {
        this.bindBtnEvents();
        this.initNetEvents();
        //AdMgr.ShowBanner();
        GameMgr.AdSetMgr.showInsert();
    }

    start(): void {
        // this.view.fuLiBtn.addClick(() => {
        //     FormMgr.open(UIConfig.KaifuActivityPanel);
        // }, this)
    }

    public onShow(params: any): void {
        console.log('params:', params)
        this.rank_type = params;
        this.getRankInfo(this.rank_type);
    }

    getRankInfo(type) {
        this.view.title1.active = false
        this.view.title2.active = false
        this.view.title3.active = false
        switch (type) {
            case '1':
            case '2':
                this.view.title3.active = true
                break
            case '7':
            case '8':
                this.view.title2.active = true
                break
            default:
                this.view.title1.active = true
                break
        }

        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_RANK_LIST, { type: type });
    }
    onToggleClick(event: Event, custom: number) {
        SoundMgr.inst.playEffect("Sounds/clickbtn");
        // let index = CocosHelper.getContenerindex(this.view.ToggleNode);
        // if (this._temp == index + 1) return;
        // this._temp = index + 1;
        this.rank_type = custom;

        this.listView.numItems = 0;
        this.getRankInfo(this.rank_type);
    }

    rankLikeCallBack(data) {
        this._curData.canLike = 0;
        this.reflashList();
        FormMgr.open(UIConfig.GetRewardsTips, data.reward);
    }

    GetTopInfoCallBack(data) {
        FormMgr.open(UIConfig.RankInfoPanel, data);
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GET_RANK_LIST, this.getRankInfoBack, this);
        EventCenter.on(GameMessageID.RankLike, this.rankLikeCallBack, this);
        EventCenter.on(GameMessageID.GetTopInfo, this.GetTopInfoCallBack, this);
    }

    bindBtnEvents() {
        this.view.btn_close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    getRankInfoBack(data: any) {
        this._curData = data;
        if (this.rank_type == '1' || this.rank_type == '2') {
            if (data.topList && data.topList.length > 10) {
                data.topList.splice(10, data.topList.length - 10)
            }
        }
        this.reflashList();
    }

    reflashList() {
        this.listView.numItems = !this._curData.topList ? [] : this._curData.topList.length;
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        this._curData.topList[idx].ranking = idx + 1;
        item.getComponent(ItemRank).setData(this._curData.topList[idx], this.rank_type, idx);
    }

    closeIt() {
        this.closeSelf();
    }
    public onHide(): void {
        EventCenter.targetOff(this);
    }
}
