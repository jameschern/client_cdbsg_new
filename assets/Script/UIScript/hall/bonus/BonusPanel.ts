// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import BonusPanel_Auto from "../../../AutoScripts/BonusPanel_Auto";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class BonusPanel extends UIWindow {

    view: BonusPanel_Auto;

    @property([sp.SkeletonData])
    EquipEffects: sp.SkeletonData[] = Array<sp.SkeletonData>();

    _curData = null;
    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TodayGift, {});
    }

    start() {
    }

    public onShow(params: any): void {
        this.modalType = new ModalType(ModalOpacity.OpacityHigh, true);
    }

    TodayGiftCallback(data) {
        this._curData = data;
        if(!this._curData.canBuy){
            this.view.Purchased.active = true;
        }else{
            this.view.Purchased.active = false;
        }
        let anim = this.view.sp.getComponent(sp.Skeleton);
        anim.setAnimation(0, "enter", false);
        anim.setCompleteListener(() => {
            anim.setAnimation(0, "loop", true);

            for (let i = 0; i < this.view.items.childrenCount; ++i) {
                if (i < data.itemInfo.length) {
                    let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.itemInfo[i]);
                    CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.view.items.children[i].getComponent(cc.Sprite));
                    CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.view.items.children[i].getComponentInChildren(cc.Sprite));
                    this.view.items.children[i].getComponentInChildren(cc.Label).string = data.itemInfo[i].number;

                    if (info.itemInfo.quality == 5) {
                       this.view.items.children[i].getComponentInChildren(sp.Skeleton).skeletonData = this.EquipEffects[0];
                       this.view.items.children[i].getComponentInChildren(sp.Skeleton).setAnimation(0, "animation", true);
                    } else if (info.itemInfo.quality == 6) {
                        this.view.items.children[i].getComponentInChildren(sp.Skeleton).skeletonData = this.EquipEffects[1];
                        this.view.items.children[i].getComponentInChildren(sp.Skeleton).setAnimation(0, "animation", true);
                    } else {
                        this.view.items.children[i].getComponentInChildren(sp.Skeleton).skeletonData = null;
                    }

                    this.view.items.children[i].getComponent(ButtonPlus).addClick(() => {
                        FormMgr.open(UIConfig.ItemInfo, {
                            id: data.itemInfo[i].id,
                            type: data.itemInfo[i].type,
                            onlyShow: true,
                        })
                    }, this)
                    this.view.items.children[i].active = true;
                } else {
                    this.view.items.children[i].active = false;
                }
            }
            this.view.buy.getComponentInChildren(cc.Label).string = data.price;

            this.view.content.active = true;
        })
    }

    BuyGiftCallback(data){
        this.view.Purchased.active = true;
        FormMgr.open(UIConfig.GetRewardsTips,data.reward)
    }

    bindBtnEvents() {
        this.view.buy.addClick(() => {
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.BuyGift, { });
        }, this)
    }


    initNetEvents() {
        EventCenter.on(GameMessageID.BuyGift, this.BuyGiftCallback, this);
        EventCenter.on(GameMessageID.TodayGift, this.TodayGiftCallback, this);
    }

    // update (dt) {}
}
