import { UIScreen } from "../../Common/UIForm";
import FormMgr from "../../Manager/FormMgr";
import GameMgr from "../../Manager/GameMgr";
import { NativeMgr } from "../../Manager/NativeMgr";
import HttpHelper from "../../Net/HttpHelper";
import { WsSocketMgr } from "../../Net/WsSocketMgr";
import UIConfig from "../../UIConfig";
import CocosHelper from "../../Utils/CocosHelper";
import MoveingTips from "../alert/MoveingTips";
import HotUpdate from "../../Manager/HotUpdate";
import Login_Auto from "../../AutoScripts/Login_Auto";
import UIManager from "../../Manager/UIManager";
import Alert from "../alert/Alert";
import SoundMgr from "../../Manager/SoundMgr";
import { AdMgr } from "../../Manager/AdMgr";
import { GameMessageID } from "../../Net/GameMessageID";
import { EventCenter } from "../../Net/EventCenter";

const { ccclass, property } = cc._decorator;


// const HttpAddress = "http://8.154.45.236:8080/ZY-APP-MANAGER";
// const HttpAddress = "http://8.130.102.236:8080/ZY-APP-MANAGER";
//   const HttpAddress = "http://172.16.3.127:9080/ZY-APP-MANAGER";
// const HttpAddress = "http://192.168.0.171:8080/ZY-APP-MANAGER"; // 王彪
//  const HttpAddress = "http://logintap.hnzhuixiang.cn:8080/ZY-APP-MANAGER";

// const HttpAddress = "http://8.130.102.236:8080/ZY-APP-MANAGER";

// const HttpAddress = CC_DEV ? "http://172.16.3.127:9080/ZY-APP-MANAGER" : "http://115.29.240.177:9080/ZY-APP-MANAGER"; //172.16.2.225 115.29.240.177
// const HttpAddress = "http://115.29.240.177:9080/ZY-APP-MANAGER";
const HttpAddress = CC_DEV ? "http://192.168.0.48:9080/ZY-APP-MANAGER" : "http://115.29.240.177:9080/ZY-APP-MANAGER";
@ccclass
export default class Login extends UIScreen {

    view: Login_Auto;
    public static agentid: string = "";
    @property(cc.Asset)
    asset_manifest: cc.Asset = null;
    @property(cc.Label)
    label_state: cc.Label = null;

    @property(cc.ProgressBar)
    proBar_hotUpdate: cc.ProgressBar = null;

    @property(cc.Label)
    label_hotUpdate: cc.Label = null;

    @property(cc.Label)
    label_version: cc.Label = null;

    private _temp: boolean = false;
    private _isInItSdk: boolean = false;
    private clickTime: number = 0
    protected onLoad(): void {
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            this.view.BtnCheck.node.active = false;
            this.view.BtnWechat.node.active = false;
        } else if (cc.sys.os == cc.sys.OS_IOS) {
            this.view.BtnWechat.node.active = false;
            this.view.BtnCheck.node.active = false;
        } else {
            // this.view.BtnCheck.node.active = true;
            this.view.BtnWechat.node.active = false;
        }
        EventCenter.on("AliPayAuthCode", this.alipayLogin, this);
        if (CC_DEV) {
            window["eventcenter"] = EventCenter
            window["FormMgr"] = FormMgr
            window["UIConfig"] = UIConfig
            window['gamemgr'] = GameMgr
        }

    }
    start() {
        SoundMgr.inst.stopBGM();
        this.view.BtnWechat.addClick(async () => {
            await this.login();
        }, this);

        this.view.BtnAliPay.addClick(async () => {
            //http获取authInfo
            //使用authInfo获取AuthCode
            await this.login();
            let isAgarn: boolean = this.view.UserAgarn.getComponent(cc.Toggle).isChecked;
            if (!isAgarn) {
                MoveingTips.popUp("请仔细阅读并同意《服务协议》和《隐私政策》");
                return;
            }
            HttpHelper.httpGetForAddress(HttpAddress, "/getAlipayAuthInfo", {}, (data) => {
                if (data.code != 0) {
                    let authInfo = data.data;
                    // NativeMgr.callNativeClass("AppActivity", "loginAliPay", authInfo);
                    if (cc.sys.os == cc.sys.OS_ANDROID) {
                        NativeMgr.callNativeClass("AppActivity", "loginAliPay", authInfo);
                    }
                    if (cc.sys.os == cc.sys.OS_IOS) {
                        NativeMgr.callNativeClass("AppController", "AlipayAuthCode", authInfo);
                    }
                } else {

                }
            })
        }, this)

        this.view.BtnErTong.addClick(async () => {
            FormMgr.open(UIConfig.ChildPrivacy);
        }, this);

        this.view.noticeBtn.addClick(async () => {
            FormMgr.open(UIConfig.NoticePanel);
        }, this);

        // this.view.noticeBtn.addClick(async () => {
        //     let url = "http://mb.zycqzl.top/apply";
        //     if (cc.sys.os == cc.sys.OS_ANDROID) {
        //         cc.sys.openURL(url);
        //     } else if (cc.sys.os == cc.sys.OS_IOS) {
        //         NativeMgr.callNativeClass("AppController", "opl",url);
        //     }
        // }, this);

        this.view.BtnXieYi.addClick(() => {
            FormMgr.open(UIConfig.UserArgeementPanel);
        }, this);
        this.view.BtnZhengCe.addClick(() => {
            FormMgr.open(UIConfig.PrivacyPolicyPanel);
        }, this);
        this.view.BtnCheck.addClick(() => {

            let isAgarn: boolean = this.view.UserAgarn.getComponent(cc.Toggle).isChecked;
            if (!isAgarn) {
                MoveingTips.popUp("请仔细阅读并同意《服务协议》和《隐私政策》");
                return;
            }
            FormMgr.open(UIConfig.AccountLoginPanel);
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                NativeMgr.callNativeClass("AppActivity", "initSDKS");
            }
        }, this);
        // this.view.testBtn.addClick(() => {

        // }, this)
        this.initServer();
    }

    ontestClick() {
        this.clickTime++
        if (this.clickTime >= 20) {
            let isAgarn: boolean = this.view.UserAgarn.getComponent(cc.Toggle).isChecked;
            if (!isAgarn) {
                MoveingTips.popUp("请仔细阅读并同意《服务协议》和《隐私政策》");
                return;
            }
            FormMgr.open(UIConfig.AccountLoginPanel);
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                NativeMgr.callNativeClass("AppActivity", "initSDKS");
            }
        }
    }

    async initServer() {
        await FormMgr.open(UIConfig.NetConnecting);
        if (cc.sys.isNative) {
            await UIManager.getInstance().loadUIForm(UIConfig.Hall.prefabUrl);
        } else {
            UIManager.getInstance().loadUIForm(UIConfig.Hall.prefabUrl);
        }
        console.log("获取服务器信息")
        this.getServer();
        SoundMgr.inst.playBGM("Sounds/login");
    }

    getServer() {
        HttpHelper.urlAddress = HttpAddress;
        HttpHelper.httpPost("/getServer", {}, (data) => {
            console.log("getServer", data);
            if (data.code != 0) {
                console.log("获取服务器信息成功");
                this.view.loginBtns.active = true;
                GameMgr.dataModalMgr.downUrl = data.data.server.downloadUrl;
                GameMgr.dataModalMgr.shareUrl = data.data.server.downloadUrl;
                GameMgr.dataModalMgr.version = data.data.server.v;
                GameMgr.dataModalMgr.hotUrl = data.data.server.qb;
                // GameMgr.dataModalMgr.hotUrl = "http://192.168.1.6:8000/update"//
                GameMgr.dataModalMgr.aa = data.data.server.aa;
                if (cc.sys.os == cc.sys.OS_IOS) {
                    if (GameMgr.dataModalMgr.canShow()) {
                        this.view.BtnWechat.node.active = false;
                    } else {
                        // this.view.BtnCheck.node.active = false;
                    }
                }
                GameMgr.dataModalMgr.initGameConfig();
                this.hotUpdateInit();
                HttpHelper.urlAddress = data.data.loginUrl;
                FormMgr.close(UIConfig.NetConnecting);
                let _isAgarn = CocosHelper.getStorage("isAgarn");
                if (_isAgarn && _isAgarn == 1) {
                    this.view.UserAgarn.getComponent(cc.Toggle).isChecked = true;
                } else {
                    FormMgr.open(UIConfig.LoginTip);
                    this.view.UserAgarn.getComponent(cc.Toggle).isChecked = false;
                }
            } else {
                console.log("重新连接服务器");
                this.unscheduleAllCallbacks();
                this.scheduleOnce(() => {
                    this.getServer();
                }, 2);
            }
        })
    }

    checkAutoLogin() {
        let gameToken = CocosHelper.getStorage("gameToken");
        HttpHelper.httpGetForAddress(HttpAddress, "/getAlipayAuthInfo", { gameToken: gameToken }, (data) => {
            if (data.code != 0) {
                if (data.event == "login") {
                    this.alipayAutoLogin(gameToken);
                }
            }
        })
    }

    private async login() {
        let isAgarn: boolean = this.view.UserAgarn.getComponent(cc.Toggle).isChecked;
        if (!isAgarn) {
            MoveingTips.popUp("请仔细阅读并同意《服务协议》和《隐私政策》");
            return;
        }

        CocosHelper.setStorage("isAgarn", 1);
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            if (!this._isInItSdk) {
                NativeMgr.callNativeClass("AppActivity", "initSDKS");
            }
            // NativeMgr.callNativeClass("AppActivity", "loginWX");
        } else if (cc.sys.os == cc.sys.OS_IOS) {
            // NativeMgr.callNativeClass("AppController", "getUmInstallParams");
            // NativeMgr.callNativeClass("AppController", "handleGetId");
            // NativeMgr.callNativeClass("AppController", "loginWX");
        } else {
        }
    }
    private static callLinkResult(param: string) {
        console.log(param);
        Login.agentid = "";
        if (cc.sys.os == cc.sys.OS_ANDROID) {
            Login.agentid = param;
        } else if (cc.sys.os == cc.sys.OS_IOS) {
            Login.agentid = param;
        }
    }

    public static async wechatCall(open_id: string, token: string, did: string, ptonetype: string) {
        await FormMgr.open(UIConfig.NetConnecting);
        console.log("openid:" + open_id + "    " + token, Login.agentid);
        HttpHelper.httpPost("", {
            // accountId:open_id,
            // password:token,
            accessToken: token,
            openId: open_id,
            inviteCode: Login.agentid,
            deviceId: did,
            os: ptonetype
        }, (data) => {
            if (data.code != 0 && data.data.wsInfo) {
                cc.log(data)
                let socMar = new WsSocketMgr();
                if (GameMgr.dataModalMgr.socketMar) {
                    GameMgr.dataModalMgr.socketMar.clearIt();
                }
                GameMgr.dataModalMgr.socketMar = socMar;
                console.log("开始链接服务器")
                // data.data.wsInfo.authServerAddress = "8.154.45.236:8083/ZY-APP-SERVER/APPServer";
                socMar.init(data.data.wsInfo.authServerAddress, data.data.wsInfo.authServerHost, data.data.wsInfo.wsid, data.data.wsInfo.wsPrivateKey);
                CocosHelper.setStorage("gameToken", data.data.userInfo.gameToken);
                cc["soc"] = socMar;
            } else {
                FormMgr.close(UIConfig.NetConnecting);
                if (data.message) {
                    MoveingTips.popUp(data.message);
                } else {
                    MoveingTips.popUp("无法连接，请稍后再试");
                }
            }
        })
    }

    public async alipayAutoLogin(gameToken) {
        await FormMgr.open(UIConfig.NetConnecting);
        HttpHelper.httpPost("", {
            gameToken: gameToken,
            inviteCode: Login.agentid,
            deviceId: "",
            os: ""
        }, (data) => {
            if (data.code != 0 && data.data.wsInfo) {
                let socMar = new WsSocketMgr();
                if (GameMgr.dataModalMgr.socketMar) {
                    GameMgr.dataModalMgr.socketMar.clearIt();
                }
                GameMgr.dataModalMgr.socketMar = socMar;
                console.log("开始链接服务器")
                socMar.init(data.data.wsInfo.authServerAddress, data.data.wsInfo.authServerHost, data.data.wsInfo.wsid, data.data.wsInfo.wsPrivateKey);
                cc["soc"] = socMar;
            } else {
                FormMgr.close(UIConfig.NetConnecting);
                if (data.message) {
                    MoveingTips.popUp(data.message);
                } else {
                    MoveingTips.popUp("无法连接，请稍后再试");
                }
            }
        })
    }

    public async alipayLogin(authCode) {
        await FormMgr.open(UIConfig.NetConnecting);
        console.log("authCode:" + authCode);
        HttpHelper.httpPost("", {
            authCode: authCode,
            inviteCode: Login.agentid,
            deviceId: "",
            os: ""
        }, (data) => {
            if (data.code != 0 && data.data.wsInfo) {
                let socMar = new WsSocketMgr();
                if (GameMgr.dataModalMgr.socketMar) {
                    GameMgr.dataModalMgr.socketMar.clearIt();
                }
                GameMgr.dataModalMgr.socketMar = socMar;
                console.log("开始链接服务器")
                socMar.init(data.data.wsInfo.authServerAddress, data.data.wsInfo.authServerHost, data.data.wsInfo.wsid, data.data.wsInfo.wsPrivateKey);
                CocosHelper.setStorage("gameToken", data.data.userInfo.gameToken);
                cc["soc"] = socMar;
            } else {
                FormMgr.close(UIConfig.NetConnecting);
                if (data.message) {
                    MoveingTips.popUp(data.message);
                } else {
                    MoveingTips.popUp("无法连接，请稍后再试");
                }
            }
        })
    }

    reflashAgarn() {
        this._isInItSdk = true;
        this.view.UserAgarn.getComponent(cc.Toggle).isChecked = true;
        CocosHelper.setStorage("isAgarn", 1);
    }

    hotUpdateInit() {
        if (!cc.sys.isNative) return;
        // if (cc.sys.os == cc.sys.OS_IOS) return;
        let self = this;
        HotUpdate.init(this.asset_manifest, (curV: string) => {
            this.label_version.string = curV;
        });
        this.view.loginBtns.active = false;
        HotUpdate.isNeedUpdateFn = function (isNeed: boolean, msg: string) {
            self.label_state.string = msg;
            if (isNeed) {
                this.view.updateNode.active = true;
                self.label_state.string = "检测到新版本，需要更新";
                setTimeout(() => {
                    self.label_state.string = "开始更新";
                    HotUpdate.hotUpdate();
                }, 100);
            } else {
                // Login.autoLogin();
                this.checkAutoLogin();
                this.view.loginBtns.active = true;
            }
        }.bind(this);

        HotUpdate.versionCompareFn = function (data: { local: string, server: string }) {
            let { local, server } = data;
            self.label_version.string = local == server ? local : `${local} -> ${server}`;
        }.bind(this);

        HotUpdate.updateFailFn = function (msg: string) {
            // console.log(msg)
            self.label_state.string = msg;
            // TODO 是否需要重新进行热更新
        }.bind(this);

        HotUpdate.updateSuccFn = function (tarV: string) {
            self.label_hotUpdate.string = "更新...100%";
            self.proBar_hotUpdate.progress = 1;

            self.label_state.string = "更新完毕";
            // console.log("需要重启游戏");
            // self.label_version.string = tarV;
            cc.audioEngine.stopAll();
            setTimeout(() => {
                cc.sys.restartVM();
            }, 100);
        }.bind(this);

        HotUpdate.updateProgressFn = function (num: number) {
            self.label_state.string = "更新中......";
            this.label_hotUpdate.string = num == 0 ? "更新检测" : "更新中..." + (num * 100).toFixed(2);
            this.proBar_hotUpdate.progress = num;
        }.bind(this);

        HotUpdate.customerHotUpdate();

    }



    public static test(str: string) {
        cc.log(str)
        console.log("JAVA调用Ts代码");
    }
}
//@ts-ignore
window.wxLogin = Login;
