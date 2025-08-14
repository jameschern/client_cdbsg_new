
export class AndroidBridge {

    private static _instance: AndroidBridge|undefined;

    initResultListener: InitResultListener|undefined;

    private splashListener: SplashListener|undefined;

     rewardListener: RewardListener|undefined;

    private insertListener: InsertListener|undefined;

    private horizontalInsertListener: HorizontalInsertListener|undefined;

    private constructor(){
        
    }

    public static get instance(): AndroidBridge {
        if (!this._instance) {
            this._instance = new AndroidBridge();
        }
        return this._instance;
    }

    public initSDK(userId: string, appKey: string, initResultListener: InitResultListener) {
        this.initResultListener = initResultListener;
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "initSdk", "(Ljava/lang/String;Ljava/lang/String;)V", userId, appKey);
    }

    private initSuccess() {
        if (this.initResultListener != null) {
            this.initResultListener.initSuccess();
        }
        //to do
    }

    private initError(message: string) {
        if (this.initResultListener != null) {
            this.initResultListener.initError(message);
        }
    }

    public preLoadReward(userId: string, posId: string) {
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "preLoadReward", "(Ljava/lang/String;Ljava/lang/String;)V", userId, posId);
    }

    public preLoadInsert(userId: string, posId: string) {
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "preLoadInsert", "(Ljava/lang/String;Ljava/lang/String;)V", userId, posId);
    }

    public preLoadHorizontalInsert(userId: string, posId: string) {
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "preLoadHorizontalInsert", "(Ljava/lang/String;Ljava/lang/String;)V", userId, posId);
    }

    public showSplash(posId: string, splashListener: SplashListener) {
        this.splashListener = splashListener;
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "showSplash", "(Ljava/lang/String;)V", posId);
    }

    private onSplashShow() {
        if (this.splashListener != null) {
            this.splashListener.onSplashShow();
        }
    }

    private onSplashError(errorCode: string, errorMessage: string) {
        if (this.splashListener != null) {
            this.splashListener.onSplashError(errorCode, errorMessage);
        }
    }

    private onSplashClick() {
        if (this.splashListener != null) {
            this.splashListener.onSplashClick();
        }
    }

    private onSplashClose() {
        if (this.splashListener != null) {
            this.splashListener.onSplashClose();
        }
    }

    public showReward(userId: string, rewardListener: RewardListener) {
        this.rewardListener = rewardListener;
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "showReward", "(Ljava/lang/String;)V", userId);
    }

    private onRewardShow(key: string) {
        if (this.rewardListener != null) {
            this.rewardListener.onRewardShow(key);
        }
    }

    private onRewardClick() {
        if (this.rewardListener != null) {
            this.rewardListener.onRewardClick();
        }
    }

    private onRewardClose(key: string) {
        if (this.rewardListener != null) {
            this.rewardListener.onRewardClose(key);
        }
    }

    private onRewardVideoEnd(key: string) {
        if (this.rewardListener != null) {
            this.rewardListener.onRewardVideoEnd(key);
        }
    }

    private onRewardVideoStart(){
        if (this.rewardListener != null) {
            this.rewardListener.onRewardVideoStart();
        }
    }

    private onRewardVerify(key: string, arg: number) {
        if (this.rewardListener != null) {
            this.rewardListener.onRewardVerify(key, arg);
        }
    }

    private onServiceResponse(code: number) {
        if (this.rewardListener != null) {
            this.rewardListener.onServiceResponse(code);
        }
    }

    private onRewardError(errorCode: string, errorMessage: string) {
        if (this.rewardListener != null) {
            this.rewardListener.onRewardError(errorCode, errorMessage);
        }
    }

    public showInsert(insertListener: InsertListener) {
        this.insertListener = insertListener;
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "showInsert", "()V");
    }

    private onInsertShow() {
        if (this.insertListener != null) {
            this.insertListener.onInsertShow();
        }
    }

    private onInsertClick() {
        if (this.insertListener != null) {
            this.insertListener.onInsertClick();
        }
    }

    private onInsertClose() {
        if (this.insertListener != null) {
            this.insertListener.onInsertClose();
        }
    }

    private onInsertError(errorCode: string, errorMessage: string) {
        if (this.insertListener != null) {
            this.insertListener.onInsertError(errorCode, errorMessage);
        }
    }

    public showHorizontalInsert(horizontalInsertListener: HorizontalInsertListener) {
        this.horizontalInsertListener = horizontalInsertListener;
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "showInsert", "()V");
    }

    private onHorizontalInsertShow() {
        if (this.horizontalInsertListener != null) {
            this.horizontalInsertListener.onHorizontalInsertShow();
        }
    }

    private onHorizontalInsertClick() {
        if (this.horizontalInsertListener != null) {
            this.horizontalInsertListener.onHorizontalInsertClick();
        }
    }

    private onHorizontalInsertClose() {
        if (this.horizontalInsertListener != null) {
            this.horizontalInsertListener.onHorizontalInsertClose();
        }
    }

    private onHorizontalInsertError(errorCode: string, errorMessage: string) {
        if (this.horizontalInsertListener != null) {
            this.horizontalInsertListener.onHorizontalInsertError(errorCode, errorMessage);
        }
    }

    public showToast(message: string) {
        jsb.reflection.callStaticMethod("com/kc/openset/bridge/CocosBridge", "showToast", "(Ljava/lang/String;)V", message);
    }

}

window["AndroidBridge"] = AndroidBridge.instance