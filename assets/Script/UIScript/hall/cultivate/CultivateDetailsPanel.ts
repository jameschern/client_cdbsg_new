

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import ListUtil from "../../../Common/Components/ListUtil";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";
import { ItemSpecies } from "../item/ItemInfo";
import CultivateDetailsItem from "./CultivateDetailsItem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CultivateDetailsPanel extends UIWindow {

    @property(ListUtil)
    listView: ListUtil = null;
    // @property(cc.Node)
    // sp_player: cc.Node = null;
    @property(sp.Skeleton)
    sp_role: sp.Skeleton = null
    @property(sp.SkeletonData)
    roleEffect: sp.SkeletonData[] = [];
    @property(cc.Node)
    sp_flag: cc.Node = null;
    @property(ButtonPlus)
    btn_close: ButtonPlus = null;
    @property(ButtonPlus)
    btn_add: ButtonPlus = null;
    @property(ButtonPlus)
    add_brawn: ButtonPlus = null;
    @property(ButtonPlus)
    btn_cancel: ButtonPlus = null;
    @property(cc.Label)
    lab_name: cc.Label = null;
    @property(cc.Label)
    lab_count: cc.Label = null;
    @property(cc.ProgressBar)
    tiliBar: cc.ProgressBar = null;
    @property(cc.Label)
    tili_value: cc.Label = null;
    @property(ButtonPlus)
    add_tili: ButtonPlus = null;
    @property(cc.Label)
    lb_countdown: cc.Label = null;
    // idx:number = 0;
    seatIndex: number = 0;


    addHpItem: number = 0;
    addSpeedItem: number = 0;

    endTime: string = ''

    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateCultivateDeails();
    }
    public onShow(params: any): void {
        this.seatIndex = params;

        // this.showInfo(params);
    }

    //垂直列表渲染器
    onListRender(item: cc.Node, idx: number) {
        item.getComponent(CultivateDetailsItem).setData(idx, this.seatIndex);
    }
    //拉到底了
    onReflashRender() {
        console.log('onReflashRender')

    }


    updateCultivateDeails() {
        let seats = CultivateMgr.ins.seat_playerId;
        this.listView.numItems = seats.length;
        let seat = CultivateMgr.ins.getCurSeatInfo(this.seatIndex);
        // let seat = CultivateMgr.ins.seats[this.idx]
        this.addHpItem = seat.addHpItem;
        this.addSpeedItem = seat.addSpeedItem;
        this.lab_count.string = seat.unclaimedAmount || 0 + "颗";
        this.tiliBar.progress = (seat.nowHp ?? 0) / (seat.maxHp ?? 1);
        this.tili_value.string = `仙力:${seat.nowHp ?? 0}` + "/" + `${seat.maxHp ?? 0}`;
        this.sp_role.node.active = false;
        this.lab_name.string = "";
        if (seat.itemId) {
            this.sp_role.node.active = true;
            let itemInfo = GameMgr.dataModalMgr.getItemInfoById(seat.itemId);
            this.lab_name.string = itemInfo.name;
            this.sp_role.skeletonData = this.roleEffect[CultivateMgr.ins.getRoleIndex(seat.itemId)];
            this.sp_role.setAnimation(0, "idle", true);
            this.endTime = seat.endTime
            let countdown = this.getCountdown(seat.endTime)
            this.lb_countdown.string = countdown.formatted
            this.unscheduleAllCallbacks()
            this.schedule(() => {
                let countdown = this.getCountdown(this.endTime)
                //没时间了 不展示
                if (countdown.days == 0 && countdown.hours == 0 && countdown.minutes == 0 && countdown.seconds == 0) {
                    //倒计时结束 不展示人物
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_CULTIVATE_INFO, {});
                    this.sp_role.node.active = false
                    this.unscheduleAllCallbacks()
                }
                this.lb_countdown.string = countdown.formatted
            }, 1)
            // CocosHelper.setItemIcon(`Items/${itemInfo.id}`, this.sp_player.getComponent(cc.Sprite));
        }

    }

    getCountdown(endTime: string) {
        const targetDate = new Date(endTime);
        const now = new Date();
        const diff = targetDate.getTime() - now.getTime();

        if (diff <= 0) {
            return {
                days: 0,
                hours: 0,
                minutes: 0,
                seconds: 0,
                formatted: '00天00:00:00'
            };
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        // 补零函数
        const padZero = (num: number) => num.toString().padStart(2, '0');

        const formatted = `${padZero(days)}天${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;

        return { days, hours, minutes, seconds, formatted };
    }

    bindBtnsEvent() {
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.btn_add.addClick(async () => {
            let seat = CultivateMgr.ins.getCurSeatInfo(this.seatIndex);
            if (seat.tierId) {
                let data = {
                    seatIndex: this.seatIndex,
                    addSpeedItem: this.addSpeedItem
                }
                await FormMgr.open(UIConfig.CultivateAddStaminal, data)
            } else {
                MoveingTips.popUp("请先放置仙灵")
            }
        }, this)


        this.add_brawn.addClick(async () => {
            let r = this.getCountdown(this.endTime)
            if (r.days == 0 && r.hours == 0 && r.minutes <= 30) {
                MoveingTips.popUp("剩余是时间不足30分钟不能添加体力")
                return
            }
            let seat = CultivateMgr.ins.getCurSeatInfo(this.seatIndex);
            if (seat.tierId) {
                let data = {
                    seatIndex: this.seatIndex,
                    addHpItem: this.addHpItem,
                    needHp: (seat.maxHp - seat.nowHp)
                }
                await FormMgr.open(UIConfig.CultivateAddBrawn, data)
            } else {
                MoveingTips.popUp("请先放置仙灵")
            }
        }, this)


    }

    onClose() {
        this.closeSelf();
    }

    cultivateAddBrawn(msg: any) {
        let seat = CultivateMgr.ins.getCurSeatInfo(this.seatIndex);
        seat.nowHp = msg.nowHp;
        this.updateCultivateDeails()
    }

    cultivatePlacePlayer(msg: any) {
        if (msg.index == this.seatIndex) {
            console.log('detail place')
            this.updateCultivateDeails()
            // this.sp_role.node.active = true;
            // let itemInfo = GameMgr.dataModalMgr.getItemInfoById(msg.itemId);
            // this.lab_name.string = itemInfo.name;
            // this.sp_role.skeletonData = this.roleEffect[CultivateMgr.ins.getRoleIndex(msg.itemId)];
            // this.sp_role.setAnimation(0, "idle", true);
            // this.tiliBar.progress = msg.hp / msg.maxHp
            // this.tili_value.string = `${msg.hp}/${msg.maxHp}`
            // this.endTime = msg.endTime
            // let countdown = this.getCountdown(msg.endTime)
            // this.lb_countdown.string = countdown.formatted
            // this.unscheduleAllCallbacks()
            // this.schedule(() => {
            //     let countdown = this.getCountdown(this.endTime)
            //     this.lb_countdown.string = countdown.formatted
            // }, 1)
        }
    }

    cultivatePillRevup(data) {
        let info = CultivateMgr.ins.getCurSeatInfo(data.index)
        if (info) {
            info.endTime = data.nowEndTime
            info.nowHp = 0
            this.updateCultivateDeails()
            let r = this.getCountdown(data.nowEndTime)
            //没时间了 不展示
            if (r.days == 0 && r.hours == 0 && r.minutes == 0 && r.seconds == 0) {
                this.sp_role.node.active = false
            }
            let reward = [
                {
                    id: 1,
                    number: data.getAmount,
                    type: ItemSpecies.currency
                }
            ]
            FormMgr.open(UIConfig.GetRewardsTips, reward);
        }
        // this.onClose();
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.CULTIVATE_ADD_BRAWN, this.cultivateAddBrawn, this);
        EventCenter.on(GameMessageID.CULTIVATE_PLACE_PLAYER, this.cultivatePlacePlayer, this);
        EventCenter.on(GameMessageID.CULTIVATE_PILL_REVUP, this.cultivatePillRevup, this);
        // EventCenter.on("changeCheckPoint", this.changeCurCheckPoint, this);
        // EventCenter.on("AliPayAuthCode", this.sendAuthCode, this);
        // EventCenter.on(GameMessageID.GetAuthInfo, this.getAuthInfo, this);
        // EventCenter.on(GameMessageID.GetQQQUN, this.GetQQQUNCallback, this);
        // EventCenter.on(GameMessageID.SKILL_HEARTBEAT, this.skillHeartbeat, this);
    }


    // update (dt) {}
}
