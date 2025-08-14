import { NativeMgr } from '../Manager/NativeMgr';
import { AndroidBridge } from './AndroidBridge';


export const APP_KEY = "E6097975B89E83D6";
export const USER_ID = "uesrId1234";
export const POS_ID_REWARD = "09A177D681D6FB81241C3DCE963DCB46";
export const POS_ID_INSERT = "1D273967F51868AF2C4E080D496D06D0";
export const POS_ID_HORIZONTAL_INSERT = "592AFB97E4FD2C63EC23AA781FF6E8B0";
export const POS_ID_SPLASH = "7D5239D8D88EBF9B6D317912EDAC6439";

export class AdSetUtils {

    private static _instance: AdSetUtils;

    private constructor() {

    }

    public static get instance(): AdSetUtils {
        if (!this._instance) {
            this._instance = new AdSetUtils();
        }
        return this._instance;
    }

    public initSDK(userId: string, appKey: string, initResultListener: InitResultListener) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.initSDK(userId, appKey, initResultListener)
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            AndroidBridge.instance.initResultListener = initResultListener;
            NativeMgr.callNativeClass("AppController", "initAdSdk", appKey, userId);
        }
    }

    public preLoadReward(userId: string, posId: string) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.preLoadReward(userId, posId)
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            NativeMgr.callNativeClass("AppController", "preloadReward", posId, userId);
        }
    }

    public preLoadInsert(userId: string, posId: string) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.preLoadInsert(userId, posId)
        }
    }

    public preLoadHorizontalInsert(userId: string, posId: string) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.preLoadHorizontalInsert(userId, posId)
        }
    }

    public showSplash(posId: string, splashListener: SplashListener) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.showSplash(posId, splashListener)
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            NativeMgr.callNativeClass("AppController", "showSplash", posId);
        }
    }

    public showReward(userId: string, rewardListener: RewardListener) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.showReward(userId, rewardListener)
        }
    }

    public showInsert(insertListener: InsertListener) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.showInsert(insertListener)
        }
    }

    public showHorizontalInsert(horizontalInsertListener: HorizontalInsertListener) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.showHorizontalInsert(horizontalInsertListener)
        }
    }

    public showToast(message: string) {
        if (cc.sys.os == cc.sys.OS_ANDROID && cc.sys.isNative) {
            AndroidBridge.instance.showToast(message)
        }
    }

}

