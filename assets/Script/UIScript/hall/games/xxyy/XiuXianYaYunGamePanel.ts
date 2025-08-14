// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BattleRoyaleRankPanel_Auto from "../../../../AutoScripts/BattleRoyaleRankPanel_Auto";
import ButtonPlus from "../../../../Common/Components/ButtonPlus";
import ListUtil from "../../../../Common/Components/ListUtil";
import { ModalType } from "../../../../Common/Struct";
import { ModalOpacity } from "../../../../Common/SysDefine";
import { UIWindow } from "../../../../Common/UIForm";
import GameMgr from "../../../../Manager/GameMgr";
import SoundMgr from "../../../../Manager/SoundMgr";
import { EventCenter } from "../../../../Net/EventCenter";
import { GameMessageID } from "../../../../Net/GameMessageID";
import CocosHelper from "../../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class XiuXianYaYunGamePanel extends UIWindow {

    @property(ButtonPlus)
    close: ButtonPlus = null

    @property(cc.Node)
    light: cc.Node = null;

    @property(cc.Node)
    p1: cc.Node = null

    @property(cc.Node)
    p2: cc.Node = null

    @property(cc.Node)
    d1: cc.Node = null

    @property(cc.Node)
    d2: cc.Node = null

    @property(sp.Skeleton)
    e1: sp.Skeleton = null

    @property(sp.Skeleton)
    e2: sp.Skeleton = null

    @property(cc.Label)
    title: cc.Label = null

    speed1: number = 100
    speed2: number = 100
    speed3: number = 100
    isEnd: boolean = true
    follow: number = 0
    isSpeedDone: boolean = false

    _curData = null;

    onLoad() {
        this.bindBtnEvents();
        this.initNetEvents();
    }

    start() {
        this.modalType = new ModalType(ModalOpacity.OpacityHalf, false);
        this.scheduleOnce(() => {
            this.isEnd = false
        }, 1)
    }

    public onShow(params: { type: number, period: string }): void {
        this._curData = params.type == 1 ? 1 : 2
        this.title.string = `第${params.period}期`
    }

    startGame() {

    }


    bindBtnEvents() {
        this.close.addClick(() => {
            this.closeSelf();
        }, this)
    }

    initNetEvents() {
        // EventCenter.on(GameMessageID.GetFlipCardRankInfo, this.GetFlipCardRankInfoCallback, this);
    }

    randInt(min: number, max: number) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    update(dt) {
        if (this.isEnd) return
        this.p1.position = this.p1.position.addSelf(cc.v3(dt * this.speed1))
        this.p2.position = this.p2.position.addSelf(cc.v3(dt * this.speed2))
        //1/4路程出闪电
        if (!this.light.active && !this.isSpeedDone) {
            if (this.p1.position.x > -140) {
                this.light.active = true
                SoundMgr.inst.playEffect("Sounds/light2");
                this.follow = Math.random() > 0.5 ? 1 : 2
                let p = this.follow == 1 ? this.p1 : this.p2
                this.light.position = cc.v3(p.x - 100, p.parent.position.y)
            }
        } else {
            this.light.position = this.light.position.addSelf(cc.v3(dt * this.speed3))
        }
        //行程过半 出现丹
        if (!this.d1.active && !this.d2.active && !this.isSpeedDone) {
            if (this.p1.position.x > -20 || this.p2.position.x > -20) {
                let d = this._curData == 1 ? this.d1 : this.d2
                d.position = d.position.addSelf(cc.v3(this.randInt(-50, 10)))
                d.active = true
            }
        } else {
            //还没有加速过 就检测丹
            if (!this.isSpeedDone) {
                if (this.d1.active) {
                    if (this.p1.position.clone().sub(this.d1.position).len() < 20) {
                        this.d1.active = false
                        this.speed1 = 200
                        this.isSpeedDone = true
                        this.light.position = cc.v3(this.p2.position.x - 100, this.p2.parent.position.y)
                        this.speed3 = 300
                        this.follow = 2
                    }
                }
                if (this.d2.active) {
                    if (this.p2.position.clone().sub(this.d2.position).len() < 20) {
                        this.d2.active = false
                        this.speed2 = 200
                        this.isSpeedDone = true
                        this.light.position = cc.v3(this.p1.position.x - 100, this.p1.parent.position.y)
                        this.speed3 = 300
                        this.follow = 1
                    }
                }
            } else { //加速过就检测结果
                //任意一个到达就结束
                if (this.p1.position.x > 220 || this.p2.position.x > 220) {
                    this.isEnd = true
                    if (this.p1.position.x > 220) {
                        this.e1.node.active = true
                        this.e1.setAnimation(0, 'arrive', false)
                        CocosHelper.runTweenSync(this.p1, cc.tween(this.p1).to(0.5, { opacity: 0 }))
                    } else {
                        this.e2.node.active = true
                        this.e2.setAnimation(0, 'arrive', false)
                        CocosHelper.runTweenSync(this.p2, cc.tween(this.p1).to(0.5, { opacity: 0 }))
                    }
                    this.scheduleOnce(() => {
                        this.closeSelf()
                        EventCenter.emit(GameMessageID.XXYY_END)
                    }, 1.5)
                }
            }
        }
        //检测哪个离雷近 就等于被劈了
        let l1 = this.p1.position.x - this.light.position.x
        let l2 = this.p2.position.x - this.light.position.x
        if (this.follow == 1) {
            if (l1 < 5) {
                this.speed1 = 0
                this.speed3 = 0
                this.light.active = false
            }
        } else {
            if (l2 < 5) {
                this.speed2 = 0
                this.speed3 = 0
                this.light.active = false
            }
        }
    }
}
