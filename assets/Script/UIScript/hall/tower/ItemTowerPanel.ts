// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import { AdSetType } from "../../../AdSet/AdSetMgr";
import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { AdMgr, AdType } from "../../../Manager/AdMgr";
import FormMgr from "../../../Manager/FormMgr";
import GameMgr from "../../../Manager/GameMgr";
import { GameMessageID } from "../../../Net/GameMessageID";
import UIConfig from "../../../UIConfig";
import CocosHelper from "../../../Utils/CocosHelper";
import { CombatType } from "../combat/CombatPanel";
import { ItemSpecies } from "../item/ItemInfo";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ItemTowerPanel extends cc.Component {

    @property(cc.Label)
    lab_floor: cc.Label = null;

    @property(cc.Label)
    lab_power: cc.Label = null;

    @property(sp.Skeleton)
    sp_boss: sp.Skeleton = null;

    @property(ButtonPlus)
    btn_attack: ButtonPlus = null;

    @property(ButtonPlus)
    btn_sweep: ButtonPlus = null;

    @property(cc.Sprite)
    spr_itemQuality: cc.Sprite = null;

    @property(cc.Sprite)
    spr_itemImg: cc.Sprite = null;

    @property(cc.Label)
    lab_itemNum: cc.Label = null;


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start() {

    }

    setData(data, nowFloor, needNum) {

        this.lab_floor.string = `第${data.floor}层`;
        if (nowFloor <= data.floor) {
            let table = GameMgr.dataModalMgr.getCardInfoById(data.cardId);
            CocosHelper.setRoleSP(`Role/${table.pic}/${table.pic}`, this.sp_boss);
            this.lab_power.string = data.power;
            this.sp_boss.node.active = true;
        } else {
            if (nowFloor > data.floor) {
                this.spr_itemQuality.node.active = false;
                this.sp_boss.node.active = false;
                this.lab_power.node.parent.active = false;
            }
        }

        let info = GameMgr.dataModalMgr.getItemInfoAndItemPath(data.reward);
        CocosHelper.setItemIcon(`ItemQuality/${info.itemInfo.quality}`, this.spr_itemQuality);
        CocosHelper.setItemIcon(`${info.path}${info.itemInfo.icon}`, this.spr_itemImg);
        this.lab_itemNum.string = data.reward.number;

        this.spr_itemQuality.node.getComponent(ButtonPlus).addClick(() => {
            FormMgr.open(UIConfig.ItemInfo, {
                id: data.reward.id,
                type: data.reward.type,
                onlyShow: true,
            })
        }, this)

        if (needNum == -1) {
            this.btn_sweep.interactable = false;
            this.btn_sweep.node.getComponentInChildren(cc.Label).string = "冷却中";
        } else {
            this.btn_sweep.interactable = true;
            if (needNum == 0) {
                this.btn_sweep.node.getComponentInChildren(cc.Label).string = `免费扫荡`;
                CocosHelper.setAdIconOrGoldIcon(true, this.btn_sweep.node.getComponentInChildren(cc.Sprite));
                this.btn_sweep.addClick(async () => {
                    // AdMgr.ShowRewardVideo(AdType.TowerSweep, () => {
                    //     GameMgr.dataModalMgr.socketMar.send(GameMessageID.TowerSweep, {});
                    // })
                    if(GameMgr.dataModalMgr.userInfo.vip2){
                        GameMgr.dataModalMgr.socketMar.send(GameMessageID.TowerSweep, {});
                    }else{
                        GameMgr.AdSetMgr.showReward(AdSetType.towerSweep, {});
                    }
                }, this);
            } else {
                this.btn_sweep.node.getComponentInChildren(cc.Label).string = `x${needNum} 扫荡`;
                CocosHelper.setAdIconOrGoldIcon(false, this.btn_sweep.node.getComponentInChildren(cc.Sprite));
                this.btn_sweep.addClick(async () => {
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.TowerSweep, {});
                }, this);
            }

        }


        if (nowFloor == data.floor) {
            this.btn_attack.node.active = true;
        } else {
            this.btn_attack.node.active = false;
        }

        if (data.floor == (nowFloor - 1)) {
            this.btn_sweep.node.active = true;
        } else {
            this.btn_sweep.node.active = false;
        }

        this.btn_attack.addClick(async () => {
            await FormMgr.open(UIConfig.CombatPanel, {
                combatType: CombatType.tower,
            })

        }, this);


    }

    // update (dt) {}
}
