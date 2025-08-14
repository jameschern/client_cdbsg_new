// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { UITips } from "../../Common/UIForm";
import NoviceGuideMgr, { NoviceCourseString, NoviceCourseType } from "../../Manager/NoviceGuideMgr";
import UIManager from "../../Manager/UIManager";
import { EventCenter } from "../../Net/EventCenter";

const { ccclass, property } = cc._decorator;

@ccclass
export default class NoviceGuide extends cc.Component {

    // @property({ type: cc.Enum(NoviceCourseType) })
    // noviceCourseType: NoviceCourseType = NoviceCourseType.End;
    noviceCourseType = 0;

    @property({ type: cc.Node })
    target: cc.Node = null;
    // // @property
    // // text: string = '';

    _label = null;
    _mask = null;
    _spine = null;
    _touchOk = null;
    onLoad() {

        // this._touchOk = this.node.getChildByName("touchOk");
        // this.scheduleOnce(() => {
        //     //动态设置位置的方法
        // }, 0)
        // this.node.active = false;
        // NoviceGuideMgr.check();
    }

    public onShow(target, course): void {
        cc.log(target)

        this.scheduleOnce(() => {
            this.target = target;
            this.noviceCourseType = course;
            this._mask = this.node.getChildByName("mask");
            this._touchOk = this.node.getChildByName("touchOk");
            this._touchOk.on(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
            this._spine = this.node.getChildByName("spine");
            this._label = this.node.getChildByName("spine").getChildByName("tipsBg").getComponentInChildren(cc.Label);
            let targetPos2 = this.target.parent.convertToWorldSpaceAR(this.target.position);
            this._mask.width = this.target.width;
            this._mask.height = this.target.height;
            this._mask.setWorldPosition(targetPos2);
            this._spine.position = this._mask.position;
            this._touchOk.width = this.target.width;
            this._touchOk.height = this.target.height;
            this._touchOk.position = this._mask.position;
            this._label.string = NoviceCourseString[this.noviceCourseType].context;
            if (NoviceCourseString[this.noviceCourseType].skew > 0) {
                this._label.node.scaleX = 1;
                this._label.node.parent.scaleX = 1;
            } else {
                this._label.node.scaleX = -1;
                this._label.node.parent.scaleX = -1;
            }
            this._label.node.parent.position = new cc.Vec2(NoviceCourseString[this.noviceCourseType].skew, 0);
            this.node.active = true;
        }, 0)
    }

    start() {
        // this.scheduleOnce(() => {
        //     //动态设置位置的方法
        //     this.setPos();

    }

    onTouchStart(event) {
        let pos = this.node.parent.convertToNodeSpaceAR(event.getLocation());
        let rect = this._touchOk.getBoundingBox();
        if (rect.contains(pos)) {
            cc.log("命中")
            if (this._touchOk["_touchListener"]) {
                this._touchOk["_touchListener"].swallowTouches = false;
            }
        } else {
            cc.log("未命中")
            if (this._touchOk["_touchListener"]) {
                this._touchOk["_touchListener"].swallowTouches = true;
            }
        }

        NoviceGuideMgr.curGuideComplete();
        // this.node.removeFromParent();
        // this.node.destroy();
    }
    protected onDestroy(): void {
        this.node.off(cc.Node.EventType.TOUCH_START, this.onTouchStart, this);
    }
}
