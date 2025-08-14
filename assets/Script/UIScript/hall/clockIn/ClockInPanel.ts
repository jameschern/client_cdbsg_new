

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ClockInPanel extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(ButtonPlus)
    btn_select: ButtonPlus = null;

    @property(ButtonPlus)
    btn_signup: ButtonPlus = null;

    @property(ButtonPlus)
    btn_rank: ButtonPlus = null;

    @property(cc.Label)
    lab_periods: cc.Label = null;

    @property(cc.Label)
    lab_periods2: cc.Label = null;

    @property(cc.Label)
    xianshi_total: cc.Label = null;

    @property(cc.Node)
    luck_icon: cc.Node = null;

    @property(cc.Label)
    luck_name: cc.Label = null;

    @property(cc.Label)
    luck_count: cc.Label = null;

    @property(cc.Label)
    lab_clock: cc.Label = null;

    @property(cc.Label)
    sign_count: cc.Label = null;

    @property(cc.Node)
    player_arr: cc.Node = null;

    @property(cc.Prefab)
    player_icon: cc.Prefab = null;

    @property(cc.Node)
    select_node: cc.Node = null;

    @property(cc.Label)
    select_num: cc.Label = null;

    @property(cc.Label)
    lab_status: cc.Label = null;

    @property(cc.Label)
    lab_mytotal: cc.Label = null;

    @property(cc.Node)
    flyInst: cc.Node = null;

    @property(cc.Node)
    flyFrom: cc.Node = null;

    @property(cc.Node)
    flyTo: cc.Node = null;

    @property(cc.Node)
    select_nums: cc.Node[] = [];

    sign_num: number = 1;
    periods: number = 0;
    dzStatus: number = 0;//按钮状态（1 显示报名  2显示打卡  3 显示领取  4打卡置灰  5报名置灰） 
    total: number = 0
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_DOT_INFO, {});
    }

    bindBtnsEvent() {
        this.btn_rank.addClick(() => {
            FormMgr.open(UIConfig.ClockInRankPanel, this.periods - 1)
        }, this)
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
            console.log("返回")
        }, this)

        this.btn_select.addClick(async () => {
            this.select_node.active = !this.select_node.active;
        }, this)

        this.btn_signup.addClick(() => {
            if (this.dzStatus == 1) {

                if (Number(this.select_num.string) <= 0) {
                    MoveingTips.popUp("仙石不能小于1");
                    return;
                }
                let xianShi = GameMgr.dataModalMgr.userInfo.xianShi;
                if (xianShi >= this.sign_num) {
                    let data = {
                        periods: this.periods,
                        bmMoney: this.sign_num
                    }
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.JOIN_DOT, data);
                } else {
                    MoveingTips.popUp("仙石不足");
                }

            } else if (this.dzStatus == 2) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.SIGN_DOT, {});
            } else if (this.dzStatus == 3) {
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.GAIN_DOT);
            }
        }, this)

        for (let i: number = 0; i < this.select_nums.length; i++) {
            let num = this.select_nums[i].getChildByName("New Label").getComponent(cc.Label).string;
            this.select_nums[i].getComponent(ButtonPlus).addClick(this.onClickSelectItem.bind(this, num, i), this)
        }

    }
    onClickSelectItem(num: number, idx: any) {
        this.sign_num = num;
        this.select_num.string = num.toString();
        this.select_node.active = false;
        this.select_nums.forEach((n, i) => {
            let b = n.getChildByName("b")
            if (b && idx == i) {
                b.active = true
            } else {
                b.active = false
            }
        })
    }

    fly() {
        let p = this.flyInst.parent
        let f = cc.instantiate(this.flyInst)
        f.position = this.flyFrom.position
        f.active = true
        p.addChild(f)
        cc.tween(f).to(0.5, { position: this.flyTo.position }).call(() => {
            f.isValid && f.destroy()
        }).start()
    }

    onClose() {
        this.closeSelf();
    }
    onGetClockInInfo(msg: any) {
        this.dzStatus = msg.dzStatus;
        this.periods = msg.periods;
        // this.sign_num = msg.joinNum
        this.lab_periods.string = `第${msg.periods}期`;
        this.lab_periods2.string = `第${msg.periods - 1}期`;
        this.xianshi_total.string = msg.totalMoney;
        this.total = parseInt(msg.totalMoney) - msg.joinNum
        this.luck_count.string = msg.cuMoney || 0;
        this.lab_mytotal.string = msg.joinNum > 0 ? `本期参与:${msg.joinNum}` : `未参与`
        // this.select_num.string = msg.joinNum;
        this.luck_name.string = msg.luckUserName || "";
        this.lab_clock.string = `${msg.userDzBmNum}人已打卡/${msg.userNoDkNum}人未打卡`;
        this.sign_count.string = `${msg.nowPeriodsNum}人已报名`;
        CocosHelper.loadImage(msg.luckImage, this.luck_icon.getComponent(cc.Sprite));
        this.btn_signup.enableAutoGrayEffect = false;
        this.btn_signup.interactable = true;
        switch (this.dzStatus) {
            case 1:
                this.lab_status.string = msg.joinNum == 0 ? "我要报名" : "继续添加";
                break;
            case 2:
                this.lab_status.string = "我要打卡";
                break;
            case 3:
                this.lab_status.string = "我要领奖";
                break;
            case 4:
                this.lab_status.string = "我要打卡";//置灰
                this.btn_signup.enableAutoGrayEffect = true;
                this.btn_signup.interactable = false;
                break;
            case 5:
                this.lab_status.string = "我要报名";//置灰
                this.btn_signup.enableAutoGrayEffect = true;
                this.btn_signup.interactable = false;
                break;
            default:
                break;
        }

        this.player_arr.removeAllChildren();
        for (let i: number = 0; i < msg.userTenImageUrl.length; i++) {
            let player_icon = cc.instantiate(this.player_icon)
            CocosHelper.loadImage(msg.userTenImageUrl[i], player_icon.getComponent(cc.Sprite));
            this.player_arr.addChild(player_icon);
        }
    }
    isAfter9PM() {
        // 获取当前时间的小时数
        const now = new Date();
        const hours = now.getHours();

        return hours >= 9;
    }




    onJoinDot(msg: any) {
        if (msg.joinNum > 0) {
            this.lab_mytotal.string = msg.joinNum > 0 ? `本期参与:${msg.joinNum}` : `未参与`
            this.xianshi_total.string = this.total + msg.joinNum;
            MoveingTips.popUp("报名成功");
            this.fly()
        }

    }

    onSignDot(msg) {
        MoveingTips.popUp("签到成功");
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_DOT_INFO, {});
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.GET_DOT_INFO, this.onGetClockInInfo, this);
        EventCenter.on(GameMessageID.JOIN_DOT, this.onJoinDot, this);
        EventCenter.on(GameMessageID.SIGN_DOT, this.onSignDot, this);
    }

    // update (dt) {}
}
