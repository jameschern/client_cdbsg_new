import { GameMessageID } from "../Net/GameMessageID";
import UIConfig from "../UIConfig";
import MoveingTips from "../UIScript/alert/MoveingTips";
import GetTaskReward from "../UIScript/task/GetTaskReward";
import CocosHelper from "../Utils/CocosHelper";
import FormMgr from "./FormMgr";
import GameMgr from "./GameMgr";
import { NativeMgr } from "./NativeMgr";
import SoundMgr from "./SoundMgr";
import UIManager from "./UIManager";


export enum AdType {
    init = 0,
    HangUpBonus = 1,
    QuickHangUpBonus = 2,
    MissionRefresh = 3,
    TowerSweep = 4,
    DailyChallengeSweep = 5,
    ExtractNormalOne = 6,
    ExtractAdvancedOne = 7,
}


export class AdMgr {

    public static isLook = true;
    public static adType: AdType = AdType.init;

    public static adCallback = null;


    public static changeStatus(bool) {
        this.isLook = bool;
    }

    public static ShowBanner() {
        if (this.isLook) {
            NativeMgr.callNativeClass("AppActivity", "ShowBanner", "banner");
        }
    }

    public static ShowFlSplash() {
        if (this.isLook) {
            NativeMgr.callNativeClass("AppActivity", "ShowFlSplash", "flSplash");
        }
    }

    public static ShowInterstitial() {
        if (this.isLook) {
            NativeMgr.callNativeClass("AppActivity", "ShowInterstitial", "interstitial");
        }
    }

    public static ShowRewardVideo(adType: AdType, callback) {
        if (this.isLook) {
            this.adType = adType;
            this.adCallback = callback;
            NativeMgr.callNativeClass("AppActivity", "ShowRewardVideo", "rewardVideo");
            return;
        }
        callback();
    }

    public static ShowRewardVideoFailed() {
        MoveingTips.popUp("广告异常，请稍后再试");
    }

    public static ShowRewardVideoSuccess() {
        MoveingTips.popUp("广告播放成功，领取奖励");
        console.log(this.adType)
        this.adCallback();
    }
}
//@ts-ignore
window.adMgr = AdMgr;