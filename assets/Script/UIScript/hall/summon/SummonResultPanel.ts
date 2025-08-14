// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import SummonResultPanel_Auto from "../../../AutoScripts/SummonResultPanel_Auto";
import { UIWindow } from "../../../Common/UIForm";
import CocosHelper from "../../../Utils/CocosHelper";
import RoleCard from "./RoleCard";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SummonResultPanel extends UIWindow {


    view: SummonResultPanel_Auto;
    childIndex = 0;
    cardIndex = 0;
    _node = null;
    _list = [];
    _curData = null;
    // LIFE-CYCLE CALLBACKS:
    onLoad() {

        this.view.animNode.getComponent(cc.Animation).once(cc.Animation.EventType.FINISHED, () => {
            this.showAnimEndEvent()
        });
    }

    start() {
        this.view.sure.node.active = false;
        this.view.sure.addClick(() => {
            this.closeSelf();
        }, this)

    }

    public onShow(params: any): void {
        if (params) {
            this._curData = params;
            this._list = params.hasId.concat(params.noHasId);
        }
    }

    showAnimEndEvent() {
        if (this._curData.type == 1) {
            this.view.ResultNodeOne.active = true;
            this._node = this.view.ResultNodeOne;
            this.showCardOne();
        }
        if (this._curData.type == 2) {
            this.view.ResultNodeTen.active = true;
            this._node = this.view.ResultNodeTen;

            this.showCardTen();
        }
    }

    async showCardTen() {
        let self = this;
        if (self.childIndex >= self._node.childrenCount) {
            this.view.sure.node.active = true;
            return;
        }
        // await CocosHelper.sleepSync(0.1);
        CocosHelper.runTweenSync(self._node.children[self.childIndex], cc.tween().to(0.2, { scaleX: 0 }).call(() => {
            self._node.children[self.childIndex].getComponent(RoleCard).setData({cardId:self._list[self.cardIndex]});
            CocosHelper.runTweenSync(self._node.children[self.childIndex], cc.tween().to(0.2, { scaleX: 1 }))
            self.childIndex++;
            self.cardIndex++;
            self.showCardTen();
        }))
    }

    async showCardOne() {
        let self = this;
        await CocosHelper.sleepSync(0.2);
        CocosHelper.runTweenSync(self._node.children[self.childIndex], cc.tween().to(0.1, { scaleX: 0 }).call(() => {
            self._node.children[self.childIndex].getComponent(RoleCard).setData({cardId:self._list[self.cardIndex]});
            CocosHelper.runTweenSync(self._node.children[self.childIndex], cc.tween().to(0.1, { scaleX: 1.5 }))
            this.view.sure.node.active = true;
        }))
    }


    test() {
        // CocosHelper.runTweenSync(this.view["BossHx" + this._curBoss], cc.tween().to(1, { opacity: 255 }).call(() => {
        //     this.view.top.getComponent(cc.Sprite).spriteFrame = this.bossBgs[this._curBoss - 1];
        //     this.view.top2.active = false;
        //     this._isPlayAnim = false;
        //     this.startAttack();
        // }));

        // CocosHelper.runTweenSync(this._view._ImgC_poker.node, cc.tween().to(0.5,{eulerAngles:new cc.Vec3(0,90,0)}).call(()=>{
        //     this._view._ImgC_poker.getComponent(cc.Sprite).spriteFrame = this.pokerImg.getSpriteFrame("card_2");
        // }).to(0.5,{eulerAngles:new cc.Vec3(0,0,0)}).start();
    }

    // update (dt) {}
}
