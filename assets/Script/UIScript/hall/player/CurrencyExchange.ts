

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

enum EX_TYPE {
    LING_SHI = 1,
    XIAN_SHI = 2,
    SHEN_SHI = 3
}

@ccclass
export default class CurrencyExchange extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;

    @property(ButtonPlus)
    item1: ButtonPlus = null;

    @property(ButtonPlus)
    item2: ButtonPlus = null;

    @property(ButtonPlus)
    btn_minus: ButtonPlus = null;

    @property(ButtonPlus)
    btn_add: ButtonPlus = null;

    //选择转换的数量
    @property(cc.Label)
    lab_num: cc.Label = null;

    //转换比例
    @property(cc.Label)
    lab_rate: cc.Label = null;

    @property(cc.Label)
    item_name1: cc.Label = null;

    @property(cc.Label)
    item_name2: cc.Label = null;

    @property(cc.Label)
    lab_count1: cc.Label = null;

    @property(cc.Label)
    lab_count2: cc.Label = null;

    @property(cc.Label)
    lab_spend: cc.Label = null;

    @property(cc.Label)
    lab_get: cc.Label = null;

    @property(cc.Node)
    itemArr1: cc.Node = null;

    @property(cc.Node)
    itemArr2: cc.Node = null;

    @property(ButtonPlus)
    item11: ButtonPlus = null;

    @property(ButtonPlus)
    item12: ButtonPlus = null;

    @property(ButtonPlus)
    item13: ButtonPlus = null;

    @property(ButtonPlus)
    item21: ButtonPlus = null;

    @property(ButtonPlus)
    item22: ButtonPlus = null;

    @property(ButtonPlus)
    item23: ButtonPlus = null;

    @property(ButtonPlus)
    btn_exchange: ButtonPlus = null;

    @property(cc.EditBox)
    eb: cc.EditBox = null;

    @property(cc.Node)
    arrow: cc.Node = null;

    @property(ButtonPlus)
    btn_change: ButtonPlus = null;


    exchange_num: number = 1;
    // LIFE-CYCLE CALLBACKS:

    exchange_map: Map<string, { self: number, target: number }> = new Map()
    get left_type() {
        return this._left_type
    }
    set left_type(v: EX_TYPE) {
        this._left_type = v
        this.updateSelectIcon(this.item1.node, v)
        // this.updateLbCount(this.lab_count1, v)
        this.updateExchangeRate()
    }
    _left_type: EX_TYPE = EX_TYPE.LING_SHI

    get right_type() {
        return this._right_type
    }
    set right_type(v: EX_TYPE) {
        this._right_type = v
        this.updateSelectIcon(this.item2.node, v)
        // this.updateLbCount(this.lab_count2, v)
        this.updateExchangeRate()
    }
    _right_type: EX_TYPE = EX_TYPE.XIAN_SHI

    exchange_num_rate: number = 1000
    _mode: number = 1
    get mode() {
        return this._mode
    }

    set mode(v: number) {
        this._mode = v ?? 1
    }

    public onShow(params: any): void {
        this.mode = params
        this.updateType()
    }

    updateType() {
        if (this.mode == 1) {
            this.left_type = EX_TYPE.LING_SHI
            this.right_type = EX_TYPE.XIAN_SHI
            this.btn_change.node.active = true
        } else {
            this.left_type = EX_TYPE.SHEN_SHI
            this.right_type = EX_TYPE.XIAN_SHI
            this.btn_change.node.active = false
        }
    }
    // onLoad () {}

    start() {
        // 1 灵石 2 仙石 3神石
        this.exchange_map.set("1_1", { self: 1, target: 1 })
        this.exchange_map.set("1_2", { self: 1000, target: 1 })
        this.exchange_map.set("1_3", { self: 1000, target: 1 })
        this.exchange_map.set("2_1", { self: 1, target: 1000 })
        this.exchange_map.set("2_2", { self: 1, target: 1 })
        this.exchange_map.set("2_3", { self: 1, target: 1 })
        this.exchange_map.set("3_1", { self: 1, target: 1000 })
        this.exchange_map.set("3_2", { self: 1, target: 1 })
        this.exchange_map.set("3_3", { self: 1, target: 1 })
        this.bindBtnsEvent();
        this.initNetEvents();
        this.updateExchangeRate();
        this.updateExchange()
    }

    updateExchange() {
        // this.lab_count1.string = GameMgr.dataModalMgr.userInfo.shenShi.toString();
        // this.lab_count2.string = GameMgr.dataModalMgr.userInfo.xianShi.toString();
        this.lab_num.string = this.exchange_num.toString();
        this.eb.string = this.exchange_num.toString();
        this.updateAryCount(this.itemArr1.children)
        this.updateAryCount(this.itemArr2.children)
    }

    updateLbCount(lb: cc.Label, v: number) {
        let count = GameMgr.dataModalMgr.userInfo.lingShi
        switch (v) {
            case 2:
                count = GameMgr.dataModalMgr.userInfo.xianShi
                break
            case 3:
                count = GameMgr.dataModalMgr.userInfo.shenShi
                break
            default:
                count = 0
                break
        }
        lb.string = count.toString()
    }

    updateAryCount(ary: cc.Node[]) {
        ary.forEach((c, i) => {
            let com = c.getChildByName('lab_num').getComponent(cc.Label)
            switch (i) {
                case 0:
                    com.string = GameMgr.dataModalMgr.userInfo.lingShi.toString()
                    break
                case 1:
                    com.string = GameMgr.dataModalMgr.userInfo.xianShi.toString()
                    break
                case 2:
                    com.string = GameMgr.dataModalMgr.userInfo.shenShi.toString()
                    break
            }
        })
    }

    updateSelectIcon(node: cc.Node, type: number) {
        let icon = node.getChildByName("icon")
        CocosHelper.setItemIcon(`Items/${type}`, icon.getComponent(cc.Sprite))
        node.getChildByName('name').getComponent(cc.Label).string = this.getTypeName(type)
    }


    getTypeName(t: EX_TYPE): string {
        return t == EX_TYPE.LING_SHI ? '灵石' : (t == EX_TYPE.XIAN_SHI ? "仙石" : "神石")
    }

    bindBtnsEvent() {
        //返回
        this.btn_close.addClick(async () => {
            this.onClose();
        }, this)

        this.item1.addClick(async () => {
            this.itemArr1.active = !this.itemArr1.active;
        }, this)

        this.item2.addClick(async () => {
            this.itemArr2.active = !this.itemArr2.active;
        }, this)

        this.btn_minus.addClick(async () => {
            if (this.exchange_num > 1) {
                this.exchange_num -= 1;
                this.updateExchangeRate();
            }
        }, this)

        this.btn_add.addClick(async () => {
            let t = this.exchange_num += 1;
            this.calMax()
            if (t <= this.exchange_num) {
                this.updateExchangeRate();
            } else {
                let n = this.getTypeName(this.arrow.scaleX > 0 ? this.left_type : this.right_type)
                MoveingTips.popUp(`${n}不足`);
            }
        }, this)

        this.item11.addClick(async () => {
            this.itemArr1.active = !this.itemArr1.active;
            this.left_type = EX_TYPE.LING_SHI
        }, this)

        this.item12.addClick(async () => {
            this.itemArr1.active = !this.itemArr1.active;
            this.left_type = EX_TYPE.XIAN_SHI
        }, this)

        this.item13.addClick(async () => {
            this.itemArr1.active = !this.itemArr1.active;
            this.left_type = EX_TYPE.SHEN_SHI
        }, this)

        this.item21.addClick(async () => {
            this.itemArr2.active = !this.itemArr2.active;
            this.right_type = EX_TYPE.LING_SHI
        }, this)

        this.item22.addClick(async () => {
            this.itemArr2.active = !this.itemArr2.active;
            this.right_type = EX_TYPE.XIAN_SHI
        }, this)

        this.item23.addClick(async () => {
            this.itemArr2.active = !this.itemArr2.active;
            this.right_type = EX_TYPE.SHEN_SHI
        }, this)

        this.btn_exchange.addClick(async () => {
            let amount = this.exchange_num
            // if (this.right_type == EX_TYPE.LING_SHI) {
            //     amount = this.exchange_num * this.exchange_num_rate
            // }
            let st = this.left_type
            let tt = this.right_type

            if (this.arrow.scaleX < 0) {
                st = this.right_type
                tt = this.left_type
                amount = this.exchange_num * 1000
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.D_H, { amount: amount, sourceType: st, targetType: tt });
        }, this)
        this.btn_change.addClick(() => {
            this.arrow.scaleX = this.arrow.scaleX > 0 ? -1 : 1
            this.calMax()
            this.updateExchangeRate()
        }, this)

    }

    updateExchangeRate() {
        let cfg = this.exchange_map.get(`${this.left_type}_${this.right_type}`)
        if (cfg) {
            // if (this.left_type == 1) {
            this.exchange_num_rate = cfg.self
            this.lab_count1.string = `${this.exchange_num * this.exchange_num_rate}`
            this.lab_count2.string = this.exchange_num.toString()
            this.lab_spend.string = `实际${this.arrow.scaleX > 0 ? "消耗" : "获得"}:${this.exchange_num * this.exchange_num_rate}${this.getTypeName(this.left_type)}`
            this.lab_get.string = `实际${this.arrow.scaleX < 0 ? "消耗" : "获得"}:${this.exchange_num}${this.getTypeName(this.right_type)}`
            // } else {
            //     this.exchange_num_rate = cfg.target
            //     this.lab_count1.string = this.exchange_num.toString()
            //     this.lab_count2.string = `${this.exchange_num * this.exchange_num_rate}`
            //     this.lab_spend.string = `实际消耗:${this.exchange_num}${this.getTypeName(this.left_type)}`
            //     this.lab_get.string = `实际获得:${this.exchange_num * this.exchange_num_rate}${this.getTypeName(this.right_type)}`
            // }
            this.lab_rate.string = `${cfg.self}:${cfg.target}`
            this.lab_num.string = this.exchange_num.toString()
            this.eb.string = this.exchange_num.toString()
        }
    }

    onEditEnd() {
        this.exchange_num = parseInt(this.eb.string) || 1
        this.calMax()
        this.updateExchangeRate()
    }

    calMax() {
        let max = this.arrow.scaleX < 0 ? Math.floor(GameMgr.dataModalMgr.userInfo.xianShi) : Math.floor(GameMgr.dataModalMgr.userInfo.lingShi)
        if (this.left_type == EX_TYPE.SHEN_SHI) {
            max = GameMgr.dataModalMgr.userInfo.shenShi
        } else if (this.arrow.scaleX > 0) { //不是神石 就是灵石 灵石数量需要/1000
            max /= 1000
            max = Math.floor(max)
        }
        if (this.exchange_num > max)
            this.exchange_num = max
    }

    onClose() {
        this.closeSelf();
    }

    updateExchangeConfirm(msg: any) {
        MoveingTips.popUp("兑换成功");
        this.closeSelf();
    }
    initNetEvents() {
        EventCenter.on(GameMessageID.D_H, this.updateExchangeConfirm, this);
    }

    // update (dt) {}
}
