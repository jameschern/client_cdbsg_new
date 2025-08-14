import { SysDefine } from "../Common/SysDefine";
import CocosHelper from "../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SoundMgr extends cc.Component {

    private audioCache: { [key: string]: cc.AudioClip } = cc.js.createMap();

    private static _inst: SoundMgr = null;                     // 单例
    public static get inst(): SoundMgr {
        if (this._inst == null) {
            this._inst = cc.find(SysDefine.SYS_UIROOT_NAME).addComponent<SoundMgr>(this);
        }
        return this._inst;
    }

    private bgmVolume: number = 1;
    private sfxVolume: number = 1;
    private _bgmUrl: any;
    private bgmAudioID: any = -1;

    public stopPlayEffect: boolean = false;
    onLoad() {
        let bgV = CocosHelper.getStorage("bgmVolume");
        if (bgV != null) {
            this.bgmVolume = parseFloat(bgV);
        }
        if (this.bgmVolume == 0) this.bgmVolume = 0.0001;
        cc.audioEngine.setMusicVolume(this.bgmVolume);
        let sfV = CocosHelper.getStorage("sfxVolume");
        if (sfV != null) {
            this.sfxVolume = parseFloat(sfV);
        }
        if (this.sfxVolume == 0) this.sfxVolume = 0.0001;
        cc.audioEngine.setEffectsVolume(this.sfxVolume);
        cc.game.on(cc.game.EVENT_HIDE, () => {
            cc.audioEngine.pauseAll();
        }, this);
        cc.game.on(cc.game.EVENT_SHOW, () => {
            cc.audioEngine.resumeAll();
        }, this);
    }
    public async playBGM(url: string) {
        // cc.log("playBGM", url);
        if (this._bgmUrl == url) return;
        this._bgmUrl = url;
        if (this.bgmAudioID >= 0) {
            cc.audioEngine.stop(this.bgmAudioID);
            this.bgmAudioID = -1;
        }
        if (this.audioCache[url]) {
            this.bgmAudioID = cc.audioEngine.playMusic(this.audioCache[url], true);
            return;
        }
        let sound = await CocosHelper.loadResSync<cc.AudioClip>(url, cc.AudioClip);
        if (!sound) {
            return;
        }
        this.audioCache[url] = sound;
        this.bgmAudioID = cc.audioEngine.playMusic(this.audioCache[url], true);
    }

    public stopBGM() {
        // cc.log("stopBGM");
        if (this.bgmAudioID >= 0) {
            cc.audioEngine.stop(this.bgmAudioID);
            this.bgmAudioID = -1;
        }
    }

    /** 播放音效 */
    public async playEffect(url: string, loop = false) {
        if (this.stopPlayEffect) return;
        if (!url || url === '') return;

        if (this.audioCache[url]) {
            cc.audioEngine.playEffect(this.audioCache[url], loop);
            return;
        }
        let sound = await CocosHelper.loadResSync<cc.AudioClip>(url, cc.AudioClip);
        if (!sound) {
            return;
        }
        this.audioCache[url] = sound;
        cc.audioEngine.playEffect(this.audioCache[url], loop);
    }

    getSFXVolume() {
        return this.sfxVolume
    }

    getBGMVolume() {
        return this.bgmVolume
    }

    setSFXVolume(v) {
        if (this.sfxVolume != v) {
            CocosHelper.setStorage("sfxVolume", v);
            this.sfxVolume = v;
            if (this.sfxVolume == 0) this.sfxVolume = 0.0001;
            cc.audioEngine.setEffectsVolume(this.sfxVolume);
        }
    }

    setBGMVolume(v, force = null) {
        if (this.bgmAudioID >= 0) {
            if (v > 0) {
                cc.audioEngine.resume(this.bgmAudioID);
            }
            else {
                cc.audioEngine.pause(this.bgmAudioID);
            }
        }
        if (this.bgmVolume != v || force) {
            CocosHelper.setStorage("bgmVolume", v);
            this.bgmVolume = v;
            if (this.bgmVolume == 0) this.bgmVolume = 0.0001;
            cc.audioEngine.setMusicVolume(this.bgmVolume);
        }
    }
}
