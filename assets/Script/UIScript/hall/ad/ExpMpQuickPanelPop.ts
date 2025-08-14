

import { AdSetType } from "../../../AdSet/AdSetMgr";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SkillsMgr } from "../../../Manager/SkillsMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ExpMpQuickPanelPop extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(cc.Label)
    lab_text: cc.Label = null;

    @property(cc.Label)
    lab_desc1: cc.Label = null;

    @property(cc.Label)
    lab_desc2: cc.Label = null;

    @property(cc.Node)
    bar_color: cc.Node = null;

    @property(cc.ProgressBar)
    ProgressBar: cc.ProgressBar = null;

    @property(cc.Label)
    bar_count: cc.Label = null;

    @property(ButtonPlus)
    btn_ad: ButtonPlus = null;

    @property(cc.Node)
    item_node: cc.Node = null;

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(ButtonPlus)
    btn_use: ButtonPlus = null;

    @property(cc.Label)
    ad_text: cc.Label = null;

    @property(cc.Label)
    use_text: cc.Label = null;

    popType: number = 0;//经验值 1 体力值 2灵力值

    itemId: number = 0;

    itemCount: number = 1;//使用数量
    adCount: number = 0;
    adTotal: number = 0;
    cur_val: number = 0;
    total_val: number = 0;
    adIndex: number = 0
    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_AD_COUNT, { adIndex: this.adIndex });
    }
    public onShow(params: any): void {
        this.popType = params;
        this.btn_use.node.active = this.popType != 0;
        let adIndex: number = 0;
        if (this.popType == 0) {
            adIndex = 1001;
            this.item_node.active = false;
            this.lab_text.string = "增加经验值";
            this.use_text.string = "增加经验";
            this.lab_desc1.string = "观看广告每次增加100点";
            this.lab_desc2.string = "释放技能每次增加10点";
            this.bar_color.color = new cc.Color(203, 150, 47);
        } else if (this.popType == 1) {
            adIndex = 1002;
            this.itemId = 20;
            this.item_node.active = true;
            this.lab_text.string = "恢复体力值"
            this.use_text.string = "恢复体力";
            this.lab_desc1.string = "观看广告每次恢复50点";
            this.lab_desc2.string = "使用体力丹每瓶恢复1000点";
            this.bar_color.color = new cc.Color(35, 151, 222);
        } else {
            adIndex = 1003;
            this.itemId = 21;
            this.item_node.active = true;
            this.lab_text.string = "恢复灵力值";
            this.use_text.string = "恢复灵力";
            this.lab_desc1.string = "观看广告每次回复2点";
            this.lab_desc2.string = "使用灵力丹每瓶恢复1000点";
            this.bar_color.color = new cc.Color(255, 0, 0);
        }
        this.adIndex = adIndex
        this.updateAdCount();

    }

    getAdCount(msg: any) {
        this.adTotal = msg.allCount;
        this.adCount = msg.canLookCount;
        this.updateAdCount();
    }

    updateAdCount() {
        if (this.popType == 0) {
            this.ad_text.string = `看广告 ${this.adCount}/${this.adTotal}`;
            this.total_val = SkillsMgr.ins.maxExp;
            this.cur_val = GameMgr.dataModalMgr.userInfo.curExp;
        } else if (this.popType == 1) {
            this.ad_text.string = `看广告 ${this.adCount}/${this.adTotal}`;
            this.total_val = SkillsMgr.ins.maxMp;
            this.cur_val = GameMgr.dataModalMgr.userInfo.curMp;
        } else {
            this.ad_text.string = `看广告 ${this.adCount}/${this.adTotal}`;
            this.total_val = SkillsMgr.ins.maxLingLi;
            this.cur_val = GameMgr.dataModalMgr.userInfo.curLingLi;
        }
        CocosHelper.setItemIcon(`Items/${this.itemId}`, this.item_icon.getComponent(cc.Sprite));

        this.ProgressBar.progress = this.cur_val / this.total_val;
        this.bar_count.string = `${this.cur_val}/${this.total_val}`;
    }

    updateExpMpQuick(msg: any) {
        if (msg) {
            this.updateAdCount();
            MoveingTips.popUp("恢复成功");
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.GET_AD_COUNT, { adIndex: this.adIndex });
        }

    }

    initNetEvents() {
        EventCenter.on("updatePlayer", this.updateExpMpQuick, this);
        EventCenter.on(GameMessageID.GET_AD_COUNT, this.getAdCount, this);
        // EventCenter.on(GameMessageID.AD_ADD_EXP, this.getAdCount, this);
        // EventCenter.on(GameMessageID.RESTORE_TILI, this.updateAdCount, this);
        // EventCenter.on(GameMessageID.RESTORE_LINGLI, this.updateAdCount, this);
    }

    sedLockAd() {
        if (this.popType == 0) {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.AD_ADD_EXP, { isLook: 1 });
        } else if (this.popType == 1) {
            if (this.cur_val >= this.total_val) {
                MoveingTips.popUp("体力值已满，无需看广告");
                return;
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.RESTORE_TILI, { isLook: 1 });
        } else {
            if (this.cur_val >= this.total_val) {
                MoveingTips.popUp("灵力值已满，无需看广告");
                return;
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.RESTORE_LINGLI, { isLook: 1 });
        }
    }
    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
        }, this)


        this.btn_ad.addClick(async () => {

            if (this.adTotal > 0) {
                if (GameMgr.dataModalMgr.userInfo.vip1 > 0) {
                    this.sedLockAd();
                    return;
                }
                if (cc.sys.os == cc.sys.OS_ANDROID || cc.sys.os == cc.sys.OS_IOS) {
                    // AdMgr.ShowRewardVideo(AdType.QuickHangUpBonus,()=>{
                    //     this.sedLockAd();
                    // })
                    GameMgr.AdSetMgr.showReward(this.popType == 0 ? AdSetType.addExp : (this.popType == 1 ? AdSetType.addHp : AdSetType.addMp), { isLook: 1 })
                } else {
                    this.sedLockAd();
                }
            } else {
                MoveingTips.popUp("广告次数已用完");
            }
        }, this)

        this.btn_use.addClick(async () => {

            let count = GameMgr.dataModalMgr.userInfo.getItemCount(this.itemId)
            if (this.itemCount > count) {
                MoveingTips.popUp("道具不足");
                return;
            }

            if (this.popType == 0) {

            } else if (this.popType == 1) {
                if (this.cur_val >= this.total_val) {
                    MoveingTips.popUp("体力值已满，无需购买");
                    return;
                }
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.RESTORE_TILI, { isLook: 0 });
            } else {
                if (this.cur_val >= this.total_val) {
                    MoveingTips.popUp("灵力值已满，无需购买");
                    return;
                }
                GameMgr.dataModalMgr.socketMar.send(GameMessageID.RESTORE_LINGLI, { isLook: 0 });
            }
        }, this)


    }

    onClose() {
        this.closeSelf();
    }


    // update (dt) {}
}
