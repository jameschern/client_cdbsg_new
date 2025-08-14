import FormMgr from "../Manager/FormMgr";
import GameMgr from "../Manager/GameMgr";
import { NativeMgr } from "../Manager/NativeMgr";
import RedPointMgr from "../Manager/RedPointMgr";
import UIManager from "../Manager/UIManager";
import UIConfig from "../UIConfig";
import MoveingTips from "../UIScript/alert/MoveingTips";
import { EventCenter } from "./EventCenter";
import { GameMessageID } from "./GameMessageID";

/*
*
*/
class GlobMessageMgr {
    //监听服务器推送过来的消息;
    public initEvents() {
        EventCenter.on(GameMessageID.UPDATE_GAME_CONFIG, this.updateGameConfig, this);//表有更新
        EventCenter.on(GameMessageID.UPDATE_USER_CAPITAL, this.updateUserCapital, this);//资产更新
        EventCenter.on(GameMessageID.UPDATE_USER_BACKPACK, this.updateUserBackpack, this);//背包更新
        EventCenter.on(GameMessageID.UPDATE_ROLE_CARD, this.updateRoleCard, this);//武将更新
        EventCenter.on(GameMessageID.UPDATE_ROLE_CARD_All, this.updateRoleCardAll, this);//武将更新
        EventCenter.on(GameMessageID.USER_LEVEL_UP, this.userLevelUp, this);//加经验
        EventCenter.on(GameMessageID.UPDATE_EXCHANGE_SPACE, this.updateExSpace, this);//交易所价格区间

        EventCenter.on(GameMessageID.UPDATE_USER_INFO, this.updateUserInfo, this);
        EventCenter.on(GameMessageID.UPDATE_USER_POWER, this.updateUserPower, this);

        EventCenter.on(GameMessageID.SEND_NOTICE, this.openNoticePanel, this);
        EventCenter.on(GameMessageID.CaiDengMi, this.showCaiDengMi, this);

        //广告相关
        EventCenter.on(GameMessageID.GET_COIN, this.watchAdBack, this);
        EventCenter.on(GameMessageID.GET_LIXIAN_REWARD, this.offlineBack, this);//离线收益
        EventCenter.on(GameMessageID.UPDATE_AD_COUNT, this.upDataAdCount, this);//广告次数
        // EventCenter.on(GameMessageID.BIND_ALI_APP, this.bindAliBack, this);

        //红点
        EventCenter.on(GameMessageID.RedPointShow, this.redPointShow, this);
        EventCenter.on(GameMessageID.RedPointHide, this.redPointHide, this);

    }

    bindAliBack(data) {
        NativeMgr.aliLogin = "";
        let _is_show = UIManager.getInstance().checkFormShowing(UIConfig.BindAliPayPanel.prefabUrl);
        if (_is_show) {
            FormMgr.close(UIConfig.BindAliPayPanel);
        }
    }

    redPointShow(data) {
        // cc.log("redPointShow", data)
        // RedPointMgr.showRedPoint(data);
    }

    redPointHide(data) {
        // cc.log("redPointHide", data)
        RedPointMgr.hideRedPoint(data);
    }

    showCaiDengMi(data){
        cc.log(data);
        FormMgr.open(UIConfig.GuessRiddlePanel,data);
    }

    updateGameConfig(data) {
        GameMgr.dataModalMgr.setGameConfig(data);
    }

    updateExSpace(data) {
        if (data["TRAD_MIN"]) {
            GameMgr.dataModalMgr.exLim = parseFloat(data["TRAD_MIN"]);
        }
        if (data["TRAD_MAX"]) {
            GameMgr.dataModalMgr.exMax = parseFloat(data["TRAD_MAX"]);
        }
    }
    offlineBack(data) {
        let userInfo = GameMgr.dataModalMgr.userInfo;
        userInfo.changeCapital({ capitalType: 1, amount: data.amount });
        let _is_show = UIManager.getInstance().checkFormShowing(UIConfig.lixianPanel.prefabUrl);
        if (_is_show) {
            FormMgr.close(UIConfig.lixianPanel);
        }
        GameMgr.dataModalMgr.userInfo.offlineReward = 0;
    }

    upDataAdCount(data) {
        GameMgr.dataModalMgr.adCount = data;
    }

    updateUserInfo(data) {
        GameMgr.dataModalMgr.userInfo.setUserInfo(data.userInfo);
        EventCenter.emit("updateUserVip");//
    }

    openNoticePanel(data){
        FormMgr.open(UIConfig.NoticePanel,data);
    }

    updateUserCapital(data) {
        switch (data.capitalType) {
            case 1:
                GameMgr.dataModalMgr.userInfo.lingShi = data.balance;
                break;
            case 2:
                GameMgr.dataModalMgr.userInfo.xianShi = data.balance;
                break;
            case 3:
                GameMgr.dataModalMgr.userInfo.shenShi = data.balance;
                break;
            case 4:
                GameMgr.dataModalMgr.userInfo.hb = data.balance;
                break;
            case 5:
                break;
        }
    }

    updateUserBackpack(data) {
        GameMgr.dataModalMgr.userInfo.setBackpack(data);
    }

    updateRoleCard(data) {
        GameMgr.dataModalMgr.userInfo.addRoleCard(data.cards);
    }

    updateRoleCardAll(data) {
        GameMgr.dataModalMgr.userInfo.setRoleCards(data.cards);
    }

    updateUserPower(data) {
        GameMgr.dataModalMgr.userInfo.curPower = data.addPower;
    }
    userLevelUp(data) {
        GameMgr.dataModalMgr.userInfo.setLevelTpInfo(data.needItem);
        GameMgr.dataModalMgr.userInfo.setPlayerInfo(data.playerInfo);
    }

    watchAdBack(data) {
        GameMgr.dataModalMgr.userInfo.changeCapital({ capitalType: 1, amount: data.amount });
    }

    levelUpBack(data) {
        let skillList = GameMgr.dataModalMgr.userInfo.skill;
        let hasIt = false;
        let newSkillTable = GameMgr.dataModalMgr.getSkillTableById(data.skillId);
        for (let i = 0; i < skillList.length; i++) {
            let skillTable = GameMgr.dataModalMgr.getSkillTableById(skillList[i].skillId);
            if (skillTable.type == newSkillTable.type) {
                hasIt = true;
                skillList[i] = data;
                MoveingTips.popUp("升级成功");
                break;
            }
        }
        if (!hasIt) {
            skillList.push(data);
        }
        GameMgr.dataModalMgr.userInfo.skillLvUp(data.skillId);
        GameMgr.dataModalMgr.userInfo.skill = skillList;
    }

    lockSkillBack(data) {
        let skillList = GameMgr.dataModalMgr.userInfo.skill;
        for (let i = 0; i < skillList.length; i++) {
            if (skillList[i].skillId == data.skillId) {
                skillList[i].lock = data.lock;
                break;
            }
        }
        GameMgr.dataModalMgr.userInfo.skill = skillList;
    }

    clearIt() {
        EventCenter.targetOff(this);
    }
}

export default new GlobMessageMgr();
