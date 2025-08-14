

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIScreen, UIWindow } from "../../../Common/UIForm";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { SkillsMgr } from "../../../Manager/SkillsMgr";
import SoundMgr from "../../../Manager/SoundMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CultivateAddBrawn extends UIWindow {

    @property(ButtonPlus)
    btn_exit: ButtonPlus = null;

    @property(cc.Node)
    item_icon: cc.Node = null;

    @property(cc.Label)
    lab_desc: cc.Label = null;

    @property(cc.EditBox)
    lab_count: cc.EditBox = null;

    @property(cc.Label)
    lab_num: cc.Label = null;

    @property(ButtonPlus)
    btn_use: ButtonPlus = null;

    @property(ButtonPlus)
    btn_minus: ButtonPlus = null;

    @property(ButtonPlus)
    btn_increase: ButtonPlus = null;

    itemCount: number = 1;
    seatIndex: number = 0;
    addHpItem: number = 0;
    needHp: number = 0

    // onLoad () {}

    start() {

        this.bindBtnsEvent();
        this.initNetEvents();


    }
    public onShow(params: any): void {

        this.seatIndex = params.seatIndex;
        this.addHpItem = params.addHpItem;
        this.needHp = params.needHp
        this.updateCultivateAddBrawn()
    }



    updateCultivateAddBrawn() {
        CocosHelper.setItemIcon(`Items/${this.addHpItem}`, this.item_icon.getComponent(cc.Sprite));
        this.lab_count.string = this.itemCount.toString();
        this.lab_num.string = `X${this.itemCount.toString()}`;
        this.lab_desc.string = `使用丹药恢复${this.itemCount}点仙力值`;
    }

    cultivateAddBrawn(msg: any) {
        if (msg) {
            MoveingTips.popUp("仙力添加成功");
            this.onClose();
        }

    }

    initNetEvents() {
        // EventCenter.on("updatePlayer", this.updateExpMpQuick, this);
        EventCenter.on(GameMessageID.CULTIVATE_ADD_BRAWN, this.cultivateAddBrawn, this);

    }


    bindBtnsEvent() {
        //返回
        this.btn_exit.addClick(async () => {
            this.onClose();
        }, this)


        this.btn_minus.addClick(() => {
            if (this.itemCount > 1) {
                this.itemCount -= 1;
                this.updateCultivateAddBrawn();
            }
        }, this)

        this.btn_minus.addLongClick(() => {
            this.schedule(() => {
                if (this.itemCount > 1) {
                    this.itemCount -= 1;
                    this.updateCultivateAddBrawn();
                }
            }, 0.1)
        }, () => {
            this.unscheduleAllCallbacks()
        }, this)

        this.btn_increase.addClick(() => {
            this.itemCount += 1;
            if (this.itemCount > this.needHp) {
                this.itemCount = this.needHp
            }
            this.updateCultivateAddBrawn();
        }, this)

        this.btn_increase.addLongClick(() => {
            this.schedule(() => {
                this.itemCount += 1;
                if (this.itemCount > this.needHp) {
                    this.itemCount = this.needHp
                }
                this.updateCultivateAddBrawn();
            }, 0.1)
        }, () => {
            this.unscheduleAllCallbacks()
        }, this)

        this.btn_use.addClick(async () => {
            let count = GameMgr.dataModalMgr.userInfo.getItemCount(this.addHpItem)
            if (this.itemCount > count) {
                MoveingTips.popUp("道具不足");
                return;
            }
            if(this.needHp == 0){
                MoveingTips.popUp("体力已满");
                return;
            }
            let data = {
                index: this.seatIndex,
                count: this.itemCount
            }
            GameMgr.dataModalMgr.socketMar.send(GameMessageID.CULTIVATE_ADD_BRAWN, data);
        }, this)


    }

    onEditEnd() {
        let c = parseInt(this.lab_count.string) || 1
        if (c > this.needHp)
            c = this.needHp
        this.itemCount = c
        this.updateCultivateAddBrawn()
    }

    onClose() {
        this.closeSelf();
    }


    // update (dt) {}
}
