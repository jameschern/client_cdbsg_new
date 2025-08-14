import { gzip, ungzip } from "pako";
import GameMgr from "../Manager/GameMgr";
import { GameMessageID } from "./GameMessageID";
import { WsSocketMgr } from "./WsSocketMgr";
import { EventCenter } from "./EventCenter";

export class WSSocket {
    private _cd_down;
    private _connected;
    private _curGameMGr: WsSocketMgr;
    private _ip;
    private _sendCount;
    private _responseCount;
    public socket: WebSocket;
    private _pingTime;
    init(mgr) {
        this._cd_down = 0;
        this._connected = false;
        this._curGameMGr = mgr;
    }
    setIPAndPort(ip) {
        this._ip = ip;
    }
    //连接
    connect(fnConnect, fnError) {
        this._sendCount = this._responseCount = 0;
        let socket: WebSocket;
        try {
            socket = new WebSocket(this._ip);
        } catch (error) {
            console.log("socket无法连接:" + error);
            return;
        }
        socket.binaryType = 'arraybuffer';
        this.socket = socket;
        socket.onopen = (event) => {
            this._connected = true;
            this.startHearbeat();
            fnConnect.call();
        }
        socket.onmessage = this.onMessageBack.bind(this);
        socket.onclose = () => {
            this.close();
        };
        socket.onerror = (event) => {
            console.log("socket error")
            this.close();
        }

    }
    reconncetion() {
        if (this._curGameMGr && GameMgr.dataModalMgr.socketMar && GameMgr.dataModalMgr.socketMar.scoket == this) {
            this._curGameMGr.reconncetion();
        }
        this.stopHearbeat();
    }
    
    onMessageBack(data) {
        let msg = ungzip(data.data, { to: 'string' });
        let message = GameMgr.dataModalMgr.socketMar.decode(msg);
        let content;
        content = JSON.parse(message);
        if (content.code == GameMessageID.PING) {//心跳
            console.log("收到心跳")
            // EventCenter.emit(GameMessageID.SKILL_HEARTBEAT);
            this._responseCount++;
        } else {
            if (this._curGameMGr && GameMgr.dataModalMgr.socketMar.scoket == this) {
                this._curGameMGr.onMessageBack(content);
            }
        }
    }

    send(messageId, data: any = {}) {
        if (!this._connected) return;
        if (this.socket != null && this._connected == true) {
            let message = { code: messageId, data: data };
            let enCodeData = GameMgr.dataModalMgr.socketMar.encode(message);
            let newData = gzip(enCodeData)
            try {
                this.socket.send(newData);
            } catch (error) {
                console.log("socket send error!")
            }
        }
    }

    ping() {
        // console.log("发送心跳")
        this._sendCount++;
        this.send(GameMessageID.PING);
    }

    close(notRE: boolean = false) {
        if (this.socket) {
            this.stopHearbeat();
            this._connected = false;
            this.socket.onclose = () => { };
            this.socket.onerror = () => { };
            this.socket.onmessage = () => { };
            this.socket.onopen = () => { };
            this.socket.close();
            this.socket = null;
        }
        if (!notRE) {
            this.reconncetion();
        }
    }

    startHearbeat() {
        this.sendPing();
        this._pingTime = setInterval(() => {
            this.sendPing();
        }, 5000);
    }

    stopHearbeat() {
        if (this._pingTime) {
            clearInterval(this._pingTime);
            this._pingTime = null;
        }
    }

    sendPing() {
        this._cd_down++;
        if (this._cd_down == 6) {
            this._cd_down = 0;
            if (this._sendCount - this._responseCount > 1) {
                this.close();
                return;
            }
            if (this._sendCount > 1000) {
                this._sendCount = this._responseCount = 0;
            }
        }
        this.ping();
    }
}
