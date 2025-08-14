/*

函数定义：
    andrid -> org.cocos2dx.javascript.Native.SayHello(String helloString, String cbName);
    ios    -> Native.SayHello : (NSString*) helloString
                         arg1 : (NSString*) cbName;
js调用写法
native.call("SayHello", "hello world", (ok) => { })
native.callClass("Native", "SayHello", "hello world", (ok) => { })

注意：
    Android 这边 接受数字的函数都要用float。
        double 在 cocos c++ 代码中未实现
*/

import { AdSetMgr } from "../AdSet/AdSetMgr";
import { EventCenter } from "../Net/EventCenter";
import { GameMessageID } from "../Net/GameMessageID";
import UIConfig from "../UIConfig";
import MoveingTips from "../UIScript/alert/MoveingTips";
import CocosHelper from "../Utils/CocosHelper";
import { AdMgr } from "./AdMgr";
import FormMgr from "./FormMgr";
import GameMgr from "./GameMgr";
import SoundMgr from "./SoundMgr";
import UIManager from "./UIManager";

export enum AndrodSign {
    Void = "V",
    String = "Ljava/lang/String;",
    Boolean = "Z",
    Float = "F",
    Double = "D",
    Int = "I",
}

export enum AdIndex {
    "addPl" = 1,
    "lixian" = 3,
    "huoqutongqian" = 4,
    "liandanjiasu" = 5,
    "renwushuangbei" = 6,
    "toudanshuaxin" = 7,
    "addlingli" = 8,
}

export class NativeMgr {

    static cbIdx: number = 0;
    static cbs = {};
    static defaultPackage = "org/cocos2dx/javascript/";
    static lastAdPlayTime: number = 0;
    static idfa: string = ''

    public static callback(cbID: string, ...args: any[]) {
        let func = this.cbs[cbID];
        // console.log("func:" + func)
        if (func) {
            delete this.cbs[cbID];
            func(...args);
            // console.log("只行了：" + func);
        } else {
            // cc.log("no func ", cbID);
        }
    }

    private static _newCB(f) {
        this.cbIdx++;
        let cbID = "" + this.cbIdx;
        this.cbs[cbID] = f;
        return cbID;
    }

    public static getStr(clazz: string, method: string, ...args: any[]) {
        return this.callWithPackage(this.defaultPackage, clazz, method, AndrodSign.String, ...args);
    }

    static async callNativeClass(clazz: string, method: string, ...args: any[]) {
        console.log("调用1：" + clazz + "   " + method);
        this.callWithPackage(this.defaultPackage, clazz, method, AndrodSign.Void, ...args);
    }

    static callWithPackage(pkg: string, clazz: string, method: string, returnTypeAndroid: AndrodSign, ...args: any[]) {
        let real_args = [];
        // console.log("调用2：" + pkg + clazz + "   " + method);
        // cc.log("clazz:", clazz);
        // cc.log("method:", method);

        if (cc.sys.os == cc.sys.OS_ANDROID) {
            var sig: string = "";
            for (let i = 0; i < args.length; i++) {
                let v = args[i];
                switch (typeof v) {
                    case 'boolean':
                        sig += AndrodSign.Boolean;
                        real_args.push(v + "");
                        break;
                    case 'string':
                        sig += AndrodSign.String;
                        real_args.push(v);
                        break;
                    case 'number':
                        sig += AndrodSign.Float;
                        real_args.push(v);
                        break;
                    case 'function':
                        sig += AndrodSign.String;
                        real_args.push(this._newCB(v));
                        break;
                }
            }
            return jsb.reflection.callStaticMethod(pkg + clazz, method, "(" + sig + ")" + returnTypeAndroid, ...real_args)
        }


        if (cc.sys.os == cc.sys.OS_IOS) {
            for (let i = 0; i < args.length; i++) {
                let v = args[i];
                if (typeof v == "function") {
                    real_args.push(this._newCB(v))
                } else {
                    real_args.push(v)
                }
                if (i == 0) {
                    method += ":"
                } else {
                    method += "arg" + i + ":"
                }
            }

            console.log("clazz:" + clazz);
            console.log("method:" + method);
            //@ts-ignore
            return jsb.reflection.callStaticMethod(clazz, method, ...real_args)
        }
    }
    public static callSaveImg(type: string) {
        MoveingTips.popUp(type);
    }
    public static copyTxt(str: string) {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            NativeMgr.callNativeClass("AppActivity", "copyText", str);
        } else if (cc.sys.os == cc.sys.OS_IOS) {
            NativeMgr.callNativeClass("AppController", "fuzhiwenben", str);
        }
        // MoveingTips.popUp("复制成功");
    }

    public static logOutWx() {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            NativeMgr.callNativeClass("AppActivity", "deleteOauth");
        } else if (cc.sys.os == cc.sys.OS_IOS) {
            NativeMgr.callNativeClass("AppController", "wxLogout");
        }
    }
    public static aliLogin: string = "";
    public static aliLoginBack(type, result) {
        if (type == 1) {
            NativeMgr.aliLogin = result;
            // GameMgr.dataModalMgr.socketMar.send(GameMessageID.BIND_ALI_APP, {result:result});
        } else {
            MoveingTips.popUp("绑定失败");
        }
    }

    public static getAuthCode(authInfo) {
        NativeMgr.callNativeClass("AppActivity", "loginAliPay", authInfo);
    }

    public static getAuthCodeCallBack(authCode) {
        EventCenter.emit("AliPayAuthCode", authCode);
    }

    public static showRewardVideoSucc() {
        GameMgr.AdSetMgr.onRewardVerify("", 0);
        GameMgr.AdSetMgr.showRewardSuccess();
    }

    public static showMyPlay() {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            NativeMgr.callNativeClass("AppActivity", "ShowMyPlay", GameMgr.dataModalMgr.userInfo.userId.toString());
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            MoveingTips.popUp("IOS暂不支持");
        }
    }

    public static showDyPlay() {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            NativeMgr.callNativeClass("AppActivity", "ShowDyPlay", GameMgr.dataModalMgr.userInfo.userId.toString());
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            MoveingTips.popUp("IOS暂不支持");
            // NativeMgr.callNativeClass("AppController", "ShowDyPlay", GameMgr.dataModalMgr.userInfo.userId.toString());
        }
    }

    public static showXWPlay() {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            NativeMgr.callNativeClass("AppActivity", "ShowXWPlay", GameMgr.dataModalMgr.userInfo.userId.toString());
        }
        if (cc.sys.os == cc.sys.OS_IOS) {
            MoveingTips.popUp("IOS暂不支持");
            // NativeMgr.callNativeClass("AppController", "ShowDyPlay", GameMgr.dataModalMgr.userInfo.userId.toString());
        }
    }

    public static setIdfa(str: string) {
        NativeMgr.idfa = str
        EventCenter.emit("setIdfa", str)
    }
}

//@ts-ignore
window.nativeMgr = NativeMgr;
