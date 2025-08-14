// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { CultivateMgr } from "../../../Manager/CultivateMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { EventCenter } from "../../../Net/EventCenter";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import MoveingTips from "../../alert/MoveingTips";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CultivateItem extends cc.Component {


    @property(cc.Label)
    lab_name: cc.Label = null;

    // @property(cc.Sprite)
    // sp_player: cc.Sprite = null;

    @property(cc.Sprite)
    sp_flag: cc.Sprite = null;

    @property(ButtonPlus)
    btn_click: ButtonPlus = null;

    @property(ButtonPlus)
    player_info: ButtonPlus = null;

    @property(sp.Skeleton)
    sp_role: sp.Skeleton = null

    @property(sp.SkeletonData)
    roleEffect: sp.SkeletonData[] = [];

    idx: number = 0;
    itemId: number = 0;
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {
        this.bindBtnsEvent();
        this.initNetEvents();

        this.updateRole()
    }

    bindBtnsEvent() {
        this.node.getComponent(ButtonPlus).addClick(async () => {
            await FormMgr.open(UIConfig.CultivateDetailsPanel, this.idx)
        }, this)

        this.btn_click.addClick(async () => {
            await FormMgr.open(UIConfig.CultivateDetailsPanel, this.idx)
        }, this)
        this.player_info.addClick(async () => {
            await FormMgr.open(UIConfig.CultivateDetailsPanel, this.idx)
            // EventCenter.emit("clickCultivateItem", this.idx);
        }, this)
    }

    updateRole() {
        this.sp_role.skeletonData = this.roleEffect[CultivateMgr.ins.getRoleIndex(this.itemId)];
        this.sp_role.setAnimation(0, "idle", true);
    }



    initNetEvents() {

    }
    setData(idx: number) {
        let pos = CultivateMgr.ins.seatPos[idx];
        this.node.setPosition(cc.v2(pos[0], pos[1]));
        let seat = CultivateMgr.ins.seats[idx];
        this.idx = seat.seatIndex;
        if (seat.tierId) {
            // this.sp_player.node.active = true;
            this.lab_name.node.active = true;
            this.sp_role.node.active = true;
            // this.sp_flag.node.active = true;
            // CocosHelper.setItemIcon(`Items/${seat.itemId}`, this.sp_player);
            let item = GameMgr.dataModalMgr.getItemInfoById(seat.itemId);
            this.itemId = seat.itemId;
            this.lab_name.string = item.name;
            this.updateRole()

        } else {
            // this.sp_player.node.active = false;
            this.lab_name.node.active = false;
            this.sp_role.node.active = false;
            // this.sp_flag.node.active = false;
        }


    }

    // update (dt) {}
}
