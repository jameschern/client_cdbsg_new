import { AndroidBridge } from './AndroidBridge';
import { AdSetUtils } from './AdSetUtils';
import GameMgr from '../Manager/GameMgr';
import { GameMessageID } from '../Net/GameMessageID';
import CocosHelper from '../Utils/CocosHelper';
import MoveingTips from '../UIScript/alert/MoveingTips';
import { NativeMgr } from '../Manager/NativeMgr';
const { ccclass, property } = cc._decorator;

const APP_KEY = "ED94D6EF9CAD9070";
const USER_ID = "uesrId1234";
const POS_ID_REWARD = "651B95A59C936C52AD2F117EC83DA54A";
const POS_ID_INSERT = "2074E98BE02CF59E7D6144EC003E9AFE";
const POS_ID_HORIZONTAL_INSERT = "592AFB97E4FD2C63EC23AA781FF6E8B0";
const POS_ID_SPLASH = "F3524DC6A91E2A23D2E0B4DFBB7CCE0F";

const APP_KEY_IOS = "29E19BFA96A8577B";
const POS_ID_REWARD_IOS = "31AFB977EC2A98E19D979DA2EEDDBD89";
const POS_ID_SPLASH_IOS = "FD5BDCDCD288409BA54EC93831A18ACA";
//测试
// const APP_KEY = "E6097975B89E83D6";
// const USER_ID = "uesrId1234";
// const POS_ID_REWARD = "09A177D681D6FB81241C3DCE963DCB46";
// const POS_ID_INSERT = "1D273967F51868AF2C4E080D496D06D0";
// const POS_ID_HORIZONTAL_INSERT = "592AFB97E4FD2C63EC23AA781FF6E8B0";
// const POS_ID_SPLASH = "7D5239D8D88EBF9B6D317912EDAC6439";


export enum AdSetType {
    none = 0,
    dailySweep = 1,
    hangUpBonus = 2,
    quickHangUpBonus = 3,
    mission = 4,
    summonNormal = 5,
    summonAdvanced = 6,
    towerSweep = 7,
    addExp = 8,
    addHp = 9,
    addMp = 10
}

const IntervalTime = 1000 * 60 * 30;

@ccclass
export class AdSetMgr extends cc.Component implements InitResultListener, SplashListener, RewardListener, InsertListener, HorizontalInsertListener {

    _AdSetType = AdSetType.none;
    _Data = {};
    _isSucc = false;
    _lastTime = 0;
    _showFplash = false;

    initSdk() {
        AdSetUtils.instance.initSDK(USER_ID, cc.sys.os == cc.sys.OS_ANDROID ? APP_KEY : APP_KEY_IOS, this);
    }

    initSuccess() {
        // AndroidBridge.instance.showToast("sdk初始化成功")
    }
    initError(message: string) {
        // AndroidBridge.instance.showToast("sdk初始化失败" + message)
    }




    preLoadReward() {
        AdSetUtils.instance.preLoadReward(USER_ID, cc.sys.os == cc.sys.OS_ANDROID ? POS_ID_REWARD : POS_ID_REWARD_IOS)
    }

    preLoadInsert() {
        AdSetUtils.instance.preLoadInsert(USER_ID, POS_ID_INSERT)
    }

    preLoadHorizontalInsert() {
        AdSetUtils.instance.preLoadHorizontalInsert(USER_ID, POS_ID_HORIZONTAL_INSERT)

    }




    showSplash() {
        if (!this._showFplash) {
            AdSetUtils.instance.showSplash(cc.sys.os == cc.sys.OS_ANDROID ? POS_ID_SPLASH : POS_ID_SPLASH_IOS, this)
            this._showFplash = true;
        }
    }

    onSplashShow() {
        // AdSetUtils.instance.showToast("onSplashShow");
    }
    onSplashError(errorCode: string, errorMessage: string) {
        // AdSetUtils.instance.showToast("onSplashError errorCode=" + errorCode + " errorMessage=" + errorMessage);
        // AdSetUtils.instance.showToast()
    }
    onSplashClick() {
        // AdSetUtils.instance.showToast("onSplashClick");
    }
    onSplashClose() {
        // AdSetUtils.instance.showToast("onSplashClose");
    }





    showReward(adsetType, data?) {
        if (GameMgr.dataModalMgr.userInfo.risk) {
            return;
        }
        if (!GameMgr.dataModalMgr.userInfo.parentId) {
            MoveingTips.popUp("暂未绑定邀请码，请前往设置-邀请码进行绑定");
            return;
        }
        this._AdSetType = adsetType;
        if (data) {
            this._Data = data;
        }
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            AdSetUtils.instance.showReward(USER_ID, this);
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            AndroidBridge.instance.rewardListener = this
            NativeMgr.callNativeClass("AppController", "showRewardVideo", POS_ID_REWARD_IOS, USER_ID);
        }
    }

    onRewardShow(key: string) {
        // AdSetUtils.instance.showToast("onRewardShow key=" + key);
    }
    onRewardClick() {
        // AdSetUtils.instance.showToast("onRewardClick");
    }
    onRewardClose(key: string) {
        // AdSetUtils.instance.showToast("onRewardClose key=" + key);
    }
    onRewardVideoEnd(key: string) {
        // AdSetUtils.instance.showToast("onRewardVideoEnd key=" + key);
    }
    onRewardVideoStart() {
        // AdSetUtils.instance.showToast("onRewardVideoStart");
    }
    onRewardVerify(key: string, arg: number) {
        // AdSetUtils.instance.showToast("onRewardVerify key=" + key + " arg=" + arg);
        this._isSucc = true;
    }
    onServiceResponse(code: number) {
        // AdSetUtils.instance.showToast("onServiceResponse code=" + code);
    }
    onRewardError(errorCode: string, errorMessage: string) {
        // AdSetUtils.instance.showToast("onRewardError errorCode=" + errorCode + " errorMessage=" + errorMessage);
        AdSetUtils.instance.showToast(`广告加载失败~请稍后重试`);
    }

    showRewardSuccess() {
        if (this._AdSetType && this._isSucc) {
            switch (this._AdSetType) {
                case AdSetType.dailySweep:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.GetSweepReward, this._Data);
                    break;
                case AdSetType.hangUpBonus:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.HangUpRewardReceive, this._Data);
                    break;
                case AdSetType.quickHangUpBonus:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.QuickHangUpRewardReceive, this._Data);
                    break;
                case AdSetType.mission:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.MissionRefresh, this._Data);
                    break;
                case AdSetType.summonNormal:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, this._Data);
                    break;
                case AdSetType.summonAdvanced:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.DrawCard, this._Data);
                    break;
                case AdSetType.towerSweep:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.TowerSweep, this._Data);
                    break;
                case AdSetType.addExp:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.AD_ADD_EXP, this._Data);
                    break;
                case AdSetType.addHp:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.RESTORE_TILI, this._Data);
                    break;
                case AdSetType.addMp:
                    GameMgr.dataModalMgr.socketMar.send(GameMessageID.RESTORE_LINGLI, this._Data);
                    break;
            }
        }
        this._AdSetType = AdSetType.none;
        this._Data = {};
        this._isSucc = false;
    }


    showInsert() {
        return
        if (GameMgr.dataModalMgr.userInfo.vip2) {
            return;
        }
        let curTime = new Date().getTime();
        if (curTime - this._lastTime > IntervalTime) {
            this._lastTime = curTime;
            AdSetUtils.instance.showInsert(this);
        }
    }

    onInsertShow() {
        // AdSetUtils.instance.showToast("onInsertShow");
    }

    onInsertClick() {
        // AdSetUtils.instance.showToast("onInsertClick");
    }

    onInsertClose() {
        // AdSetUtils.instance.showToast("onInsertClose");
    }

    onInsertError(errorCode: string, errorMessage: string) {
        // AdSetUtils.instance.showToast("onInsertError errorCode=" + errorCode + " errorMessage=" + errorMessage);
    }


    showHorizontalInsert() {
        AdSetUtils.instance.showHorizontalInsert(this);
    }

    onHorizontalInsertShow() {
        AdSetUtils.instance.showToast("onHorizontalInsertShow");
    }
    onHorizontalInsertClick() {
        AdSetUtils.instance.showToast("onHorizontalInsertClick");
    }
    onHorizontalInsertClose() {
        AdSetUtils.instance.showToast("onHorizontalInsertClose");
    }
    onHorizontalInsertError(errorCode: string, errorMessage: string) {
        AdSetUtils.instance.showToast("onHorizontalInsertError + errorCode=" + errorCode + " errorMessage=" + errorMessage);
    }
}

