import * as CryptoJS from 'crypto-js';
import FormMgr from "../Manager/FormMgr";
import GameMgr from "../Manager/GameMgr";
import UIConfig from "../UIConfig";
import MoveingTips from "../UIScript/alert/MoveingTips";
import CocosHelper from "../Utils/CocosHelper";
import { EventCenter } from "./EventCenter";
import { GameMessageID } from "./GameMessageID";
import { WSSocket } from "./WSSocket";
import UIManager from '../Manager/UIManager';
import GlobMessageMgr from './GlobMessageMgr';
import Alert from '../UIScript/alert/Alert';
import { AdMgr } from '../Manager/AdMgr';
import { NativeMgr } from '../Manager/NativeMgr';
const GAME_IS_DEBUG: boolean = true;

export class WsSocketMgr {
    private _isConnectIng;
    private _reConncetTime;
    private _address;
    public scoket: WSSocket;
    private _reConncet;
    private _privateKey: string;
    public wsId: string;
    private _reConncetCount: number = 0;
    init(ip, port, wsId, privateKey) {
        this._isConnectIng = false;
        this._reConncetTime = 1500;
        this._privateKey = privateKey;
        this.wsId = wsId;
        this._address = ip;
        this.listenEvenets();
        this.connectGameServer();
    }

    listenEvenets() {
        EventCenter.on(GameMessageID.GET_USER_INFO, this.getUserInfo, this);
        GlobMessageMgr.initEvents();
    }

    /**socket连接 */
    connectGameServer() {
        if (this.scoket) {
            this.closeSoc();
            this.scoket = null;
        }
        this.scoket = new WSSocket();
        this.scoket.init(this);
        this._isConnectIng = true;

        let connectData = this.encode({ wsPrivateKey: this._privateKey });
        connectData = encodeURIComponent(connectData);
        connectData = encodeURIComponent(connectData);
        this.scoket.setIPAndPort("ws://" + this._address + "/" + this.wsId + "/" + connectData + "?t=xxx");
        let onConnectOK = () => {
            this._isConnectIng = false;
            this._reConncetTime = 1000;
            this._reConncetCount = 0;
            console.log("socket connect success");
            this.sendGetInfo();
        };
        let onConnectFailed = () => {
            console.log("socket connect failed");
            this.reconncetion();
        };
        this.scoket.connect(onConnectOK, onConnectFailed);
    }
    //获取数据成功 进入大厅
    async getUserInfo(data) {
        console.log('data:', data)
        await FormMgr.close(UIConfig.NetConnecting);//关闭弹窗
        GameMgr.dataModalMgr.clanRole = data.clanRole
        GameMgr.dataModalMgr.serverDiff = new Date().getTime() - data.serverTime;
        GameMgr.dataModalMgr.userInfo.setUserInfo(data.userInfo);
        GameMgr.dataModalMgr.userInfo.realNameReward = data.realNameReward ? data.realNameReward : null;
        GameMgr.dataModalMgr.userInfo.setUserCapital(data.userCapitals);
        GameMgr.dataModalMgr.userInfo.setPlayerInfo(data.player);//, data.skillCount
        GameMgr.dataModalMgr.userInfo.setLevelTpInfo(data.needItem);
        GameMgr.dataModalMgr.userInfo.setRoleCards(data.cards);
        GameMgr.dataModalMgr.userInfo.setUserLvInfo(data.lvInfo);
        GameMgr.dataModalMgr.userInfo.skillCount = data.skillCount;
        GameMgr.dataModalMgr.userInfo.backPackInfo = data.backpackInfo
        GameMgr.dataModalMgr.userInfo.setBackpackInit(data);
        // GameMgr.dataModalMgr.userInfo.checkpointInfo = data.playerInfo.checkpointInfo;
        // GameMgr.dataModalMgr.userInfo.lastReceiveBoxTime = data.lastReceiveBoxTime;
        GameMgr.dataModalMgr.setGameConfig(data.tableInfo);
        GameMgr.dataModalMgr.redMinderList = data.redMinderList;
        GameMgr.dataModalMgr.userInfo.offlineReward = data.amount;
        GameMgr.dataModalMgr.adCount = data.AdLookInfo;
        GameMgr.dataModalMgr.notice = data.notice;
        GameMgr.dataModalMgr.exLim = data.exLim;
        GameMgr.dataModalMgr.exMax = data.exMax;
        GameMgr.dataModalMgr.dzGameOn = data.dzGameOn;
        GameMgr.dataModalMgr.redPackageOn = data.redPackageOn;
        GameMgr.dataModalMgr.userInfo.curPower = data.userPower;
        GameMgr.dataModalMgr.isBindALi = data.alipayAuth;
        GameMgr.dataModalMgr.cultivationConfig = data.cultivationConfig;
        GameMgr.dataModalMgr.sy1 = data.sy1;
        GameMgr.dataModalMgr.sy2 = data.sy2;
        // GameMgr.dataModalMgr.userInfo.parentNo = data.parentNo ?? '';
        EventCenter.emit(GameMessageID.UPDATE_GAME_REDPOINT, { indexList: data.redMinderList });//更新红点
        EventCenter.emit(GameMessageID.SOCKET_RECONNCETION);//重连成功
        // AdMgr.sendAdSuccess();
        GameMgr.AdSetMgr.showRewardSuccess();
        await FormMgr.open(UIConfig.Hall);
        if (data.version != GameMgr.dataModalMgr.version) {
            this.closeSoc();
            this.scoket = null;
            Alert.popUp(1, "检测到新版本，是否更新？", async (isSure) => {
                if (isSure) {
                    await FormMgr.close(UIConfig.BottomBtns);
                    await FormMgr.open(UIConfig.Login);
                }
            })
        }
        if (NativeMgr.aliLogin != "") {
            // GameMgr.dataModalMgr.socketMar.send(GameMessageID.BIND_ALI_APP, { result: NativeMgr.aliLogin });
        }
    }
    closeSoc() {
        if (this.scoket) {
            this.scoket.close(true);
        }
    }
    async reconncetion() {
        let _is_show = UIManager.getInstance().checkFormShowing(UIConfig.NetConnecting.prefabUrl);
        if (!_is_show) {
            await FormMgr.open(UIConfig.NetConnecting);
        }
        if (!this._privateKey) {
            console.log("密钥不存在");
            return;
        }
        if (this._reConncet) {
            clearTimeout(this._reConncet);
        }
        this._reConncetCount++;
        if (this._reConncetCount > 10) {
            await FormMgr.close(UIConfig.NetConnecting);//关闭弹窗
            this.backToLogin();
            return;
        }
        this._reConncet = setTimeout(() => {
            console.log("socket reconnect");
            this.connectGameServer();
            this._reConncet = null;
        }, this._reConncetTime);
        this._reConncetTime += 500;
        if (this._reConncetTime >= 3000) {
            this._reConncetTime = 3000;
        }
    }

    send(event: string, data: any = {}) {
        if (this._isConnectIng) return;
        if (!this._privateKey) {
            console.log("密钥不存在");
            return;
        }
        if (GAME_IS_DEBUG && event != GameMessageID.USER_ATTACK) console.log("发送消息：" + event + "    data:", data);
        if (this.scoket) {
            this.scoket.send(event, data);
        } else {
            console.log("发送消息时 socket不在了：消息ID：" + event);
        }
    }

    async onMessageBack(data) {
        if (GAME_IS_DEBUG && data.code != GameMessageID.USER_ATTACK && data.code != GameMessageID.updateGameDiyData) {
            console.log("收到消息:", data);
            if (cc.sys.isNative)
                console.log("收到消息:native", JSON.stringify(data));
        }
        if (this._isConnectIng == true) return;
        if (data.success == false) {
            if (data.message != "") {
                MoveingTips.popUp(data.message);
            }
            return;
        }
        if (data.code == GameMessageID.KICK_OUT) {//封号 重复登陆 等等
            this.closeSoc();
            this.scoket = null;
            Alert.popUp(1, data.message, async (isSure) => {
                if (isSure) {
                    this.backToLogin();
                }
            })
            return;
        }
        //客户端广播出去
        EventCenter.emit(data.code, data.data);
    }

    sendGetInfo() {
        let tableInfo = GameMgr.dataModalMgr.getGameConfigVer();//获取本地缓存的表的版本号
        this.send(GameMessageID.GET_USER_INFO, { tableInfo: tableInfo });
    }

    encode(content) {
        var key = CryptoJS.enc.Utf8.parse(this._privateKey);
        let text = JSON.stringify(content);
        const encrypted = CryptoJS.DES.encrypt(text, key, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 });
        let APIFMS = CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
        return APIFMS;
    }

    decode(content) {
        var key = CryptoJS.enc.Utf8.parse(this._privateKey);
        const decrypt = CryptoJS.DES.decrypt(content, key, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 });
        let result = decrypt.toString(CryptoJS.enc.Utf8);
        return result;
    }

    async backToLogin(isClear = false) {
        this.closeSoc();
        this.scoket = null;
        CocosHelper.removeStorage("oid");
        this.clearIt();
        GameMgr.dataModalMgr.socketMar = null;
        let _is_show = UIManager.getInstance().checkFormShowing(UIConfig.Login.prefabUrl);
        if (!_is_show) {
            await FormMgr.close(UIConfig.BottomBtns);
            await FormMgr.open(UIConfig.Login);
        }
        if (isClear) {
            CocosHelper.setStorage("isAgarn", 0);
            CocosHelper.setStorage("isNewUser", 1);
        }
    }

    clearIt() {
        EventCenter.targetOff(this);
        GlobMessageMgr.clearIt();
    }
}
