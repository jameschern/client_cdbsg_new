import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import MoveingTips from "../../alert/MoveingTips";



const { ccclass, property } = cc._decorator;

@ccclass
export default class TreasurePanel extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;
    @property(ButtonPlus)
    silver_Help: ButtonPlus = null;
    @property(ButtonPlus)
    silver_smoke1: ButtonPlus = null;
    @property(ButtonPlus)
    silver_smoke2: ButtonPlus = null;
    @property(ButtonPlus)
    silver_smoke3: ButtonPlus = null;
    @property(ButtonPlus)
    gold_smoke1: ButtonPlus = null;
    @property(ButtonPlus)
    gold_smoke2: ButtonPlus = null;
    @property(ButtonPlus)
    gold_smoke3: ButtonPlus = null;
    @property(ButtonPlus)
    red_smoke1: ButtonPlus = null;
    @property(ButtonPlus)
    red_smoke2: ButtonPlus = null;
    @property(ButtonPlus)
    red_smoke3: ButtonPlus = null;
    @property(ButtonPlus)
    gold_Help: ButtonPlus = null;
    @property(ButtonPlus)
    red_Help: ButtonPlus = null;

    @property(sp.Skeleton)
    ani: sp.Skeleton = null;
    @property(ButtonPlus)
    btn_close_ani: ButtonPlus = null;

    @property(ButtonPlus)
    btn_close_rule: ButtonPlus = null;
    @property(ButtonPlus)
    btn_rule: ButtonPlus = null;

    @property(cc.Node)
    rule: cc.Node = null;

    silver_num: number = 100;
    gold_num: number = 500;
    red_num: number = 1000;
    _curData = null;
    type: number = 0

    tmpReward: any = null
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        // GameMgr.dataModalMgr.socketMar.send(GameMessageID.TREASURE, {});
    }

    start() {

    }


    backTreasure(msg: any) {
        this.tmpReward = msg.rewardInfo
        let skin = this.type == 1 ? "boxC" : (this.type == 2 ? "boxB" : "boxA")
        this.ani.node.parent.active = true
        this.ani.setSkin(skin)
        this.ani.setCompleteListener(() => {
            FormMgr.open(UIConfig.GetRewardsTips, msg.rewardInfo);
            this.ani.node.parent.active = false
        })
        this.ani.setAnimation(0, 'box', false)
    }

    initNetEvents() {
        EventCenter.on(GameMessageID.TREASURE, this.backTreasure, this);
    }

    bindBtnEvents() {
        this.btn_close_ani.addClick(() => {
            this.ani.setCompleteListener(null)
            this.ani.node.parent.active = false
            FormMgr.open(UIConfig.GetRewardsTips, this.tmpReward);
        }, this)
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this);

        this.silver_smoke1.addClick(async () => {
            this.sendBuyTreasure(1, 1, this.silver_num);
        }, this);
        this.silver_smoke2.addClick(async () => {
            this.sendBuyTreasure(1, 10, this.silver_num);
        }, this);
        this.silver_smoke3.addClick(async () => {
            this.sendBuyTreasure(1, 25, this.silver_num);
        }, this);

        this.gold_smoke1.addClick(async () => {
            this.sendBuyTreasure(2, 1, this.gold_num);
        }, this);
        this.gold_smoke2.addClick(async () => {
            this.sendBuyTreasure(2, 10, this.gold_num);
        }, this);
        this.gold_smoke3.addClick(async () => {
            this.sendBuyTreasure(2, 25, this.gold_num);
        }, this);

        this.red_smoke1.addClick(async () => {
            this.sendBuyTreasure(3, 1, this.red_num);
        }, this);
        this.red_smoke2.addClick(async () => {
            this.sendBuyTreasure(3, 10, this.red_num);
        }, this);
        this.red_smoke3.addClick(async () => {
            this.sendBuyTreasure(3, 25, this.red_num);
        }, this);


        this.silver_Help.addClick(async () => {
            await FormMgr.open(UIConfig.BoxPrizesList, 0)
        }, this);
        this.gold_Help.addClick(async () => {
            await FormMgr.open(UIConfig.BoxPrizesList, 1)
        }, this);
        this.red_Help.addClick(async () => {
            await FormMgr.open(UIConfig.BoxPrizesList, 2)
        }, this);
        this.btn_close_rule.addClick(() => {
            this.clikRule()
        }, this)
        this.btn_rule.addClick(() => {
            this.clikRule()
        }, this)
    }

    clikRule() {
        this.rule.active = !this.rule.active
    }

    sendBuyTreasure(type: number, count: number, price: number) {
        let lingShi = GameMgr.dataModalMgr.userInfo.lingShi;
        if (lingShi >= price * count) {
            this.type = type
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.TREASURE, { type: type, count: count });
        } else {
            MoveingTips.popUp("灵石不足");
        }
    }

    // update (dt) {}
}
