
import GameMgr from "../Manager/GameMgr";

export class LoadProgress {
    public url: string;
    public completedCount: number;
    public totalCount: number;
    public item: any;
    public cb?: Function;
}

/** 一些cocos api 的封装, promise函数统一加上sync后缀 */
export default class CocosHelper {

    /** 加载进度 */
    public static loadProgress = new LoadProgress();

    /** 等待时间, 秒为单位 */
    public static sleepSync = function (dur: number): Promise<boolean> {
        return new Promise((resolve, reject) => {
            cc.Canvas.instance.scheduleOnce(() => {
                resolve(true);
            }, dur);
        });
    }

    /**
     * 
     * @param target 
     * @param repeat -1，表示永久执行
     * @param tweens 
     */
    public static async runRepeatTweenSync(target: any, repeat: number, ...tweens: cc.Tween[]) {
        return new Promise((resolve, reject) => {
            let selfTween = cc.tween(target);
            for (const tmpTween of tweens) {
                selfTween = selfTween.then(tmpTween);
            }
            if (repeat < 0) {
                cc.tween(target).repeatForever(selfTween).start();
            } else {
                cc.tween(target).repeat(repeat, selfTween).call(() => {
                    resolve(true);
                }).start();
            }
        });
    }
    /** 同步的tween */
    public static async runTweenSync(target: any, ...tweens: cc.Tween[]): Promise<void> {
        return new Promise((resolve, reject) => {
            let selfTween = cc.tween(target);
            for (const tmpTween of tweens) {
                selfTween = selfTween.then(tmpTween);
            }
            selfTween.call(() => {
                resolve();
            }).start();
        });
    }
    /** 停止tween */
    public static stopTween(target: any) {
        cc.Tween.stopAllByTarget(target);
    }
    public stopTweenByTag(tag: number) {
        cc.Tween.stopAllByTag(tag);
    }

    /** 同步的动画 */
    public static async runAnimSync(node: cc.Node, animName?: string | number) {
        let anim = node.getComponent(cc.Animation);
        if (!anim) return;
        let clip: cc.AnimationClip = null;
        if (!animName) clip = anim.defaultClip;
        else {
            let clips = anim.getClips();
            if (typeof (animName) === "number") {
                clip = clips[animName];
            } else if (typeof (animName) === "string") {
                for (let i = 0; i < clips.length; i++) {
                    if (clips[i].name === animName) {
                        clip = clips[i];
                        break;
                    }
                }
            }
        }
        if (!clip) return;
        await CocosHelper.sleepSync(clip.duration);
    }

    /** 加载资源异常时抛出错误 */
    public static loadResThrowErrorSync<T>(url: string, type: typeof cc.Asset, onProgress?: (completedCount: number, totalCount: number, item: any) => void): Promise<T> {
        return null;
    }

    private static _loadingMap: { [key: string]: Function[] } = {};
    public static loadRes<T>(url: string, type: typeof cc.Asset, callback: Function) {
        if (this._loadingMap[url]) {
            this._loadingMap[url].push(callback);
            return;
        }
        this._loadingMap[url] = [callback];
        this.loadResSync<T>(url, type).then((data: any) => {
            let arr = this._loadingMap[url];
            for (const func of arr) {
                func(data);
            }
            this._loadingMap[url] = null;
            delete this._loadingMap[url];
        });
    }
    /** 加载资源 */
    public static loadResSync<T>(url: string, type: typeof cc.Asset, onProgress?: (completedCount: number, totalCount: number, item: any) => void): Promise<T> {
        return new Promise((resolve, reject) => {
            if (!onProgress) onProgress = this._onProgress;
            cc.resources.load(url, type, onProgress, (err, asset: any) => {
                if (err) {
                    cc.error(`${url} [资源加载] 错误 ${err}`);
                    resolve(null);
                } else {
                    resolve(asset);
                }
            });
        });
    }
    /** 
     * 加载进度
     * cb方法 其实目的是可以将loader方法的progress
     */
    private static _onProgress(completedCount: number, totalCount: number, item: any) {
        CocosHelper.loadProgress.completedCount = completedCount;
        CocosHelper.loadProgress.totalCount = totalCount;
        CocosHelper.loadProgress.item = item;
        CocosHelper.loadProgress.cb && CocosHelper.loadProgress.cb(completedCount, totalCount, item);
    }
    /**
     * 寻找子节点
     */
    public static findChildInNode(nodeName: string, rootNode: cc.Node): cc.Node {
        if (rootNode.name == nodeName) {
            return rootNode;
        }
        for (let i = 0; i < rootNode.childrenCount; i++) {
            let node = this.findChildInNode(nodeName, rootNode.children[i]);
            if (node) {
                return node;
            }
        }
        return null;
    }

    /** 获得Component的类名 */
    public static getComponentName(com: Function) {
        let arr = com.name.match(/<.*>$/);
        if (arr && arr.length > 0) {
            return arr[0].slice(1, -1);
        }
        return com.name;
    }
    /** 加载bundle */
    public static loadBundleSync(url: string, options: any): Promise<cc.AssetManager.Bundle> {
        return new Promise((resolve, reject) => {
            cc.assetManager.loadBundle(url, options, (err: Error, bundle: cc.AssetManager.Bundle) => {
                if (!err) {
                    cc.error(`加载bundle失败, url: ${url}, err:${err}`);
                    resolve(null);
                } else {
                    resolve(bundle);
                }
            });
        });
    }

    /** 释放资源 */
    public static releaseAsset(assets: cc.Asset | cc.Asset[]) {
        this.decRes(assets);
    }
    /** 增加引用计数 */
    private static addRef(assets: cc.Asset | cc.Asset[]) {
        if (assets instanceof Array) {
            for (const a of assets) {
                a.addRef();
            }
        } else {
            assets.addRef();
        }
    }
    /** 减少引用计数, 当引用计数减少到0时,会自动销毁 */
    private static decRes(assets: cc.Asset | cc.Asset[]) {
        if (assets instanceof Array) {
            for (const a of assets) {
                a.decRef();
            }
        } else {
            assets.decRef();
        }
    }

    /** 截图 */
    public static captureScreen(camera: cc.Camera, prop?: cc.Node) {
        let newTexture = new cc.RenderTexture();
        newTexture.initWithSize(cc.visibleRect.width, cc.visibleRect.height, cc.game._renderContext.STENCIL_INDEX8);
        let canvas = document.createElement('canvas');
        let ctx = canvas.getContext('2d');
        let _size = prop.getContentSize();
        let buffer = new ArrayBuffer(_size.width * _size.height * 4);
        let pixels = new Uint8Array(buffer);
        let x = newTexture.width / 2 - prop.width / 2;
        let y = newTexture.height / 2 - prop.height / 2;
        let w = prop.width;
        let h = prop.height;
        let _data = newTexture.readPixels(pixels, x, y, w, h);
        let rowBytes = prop.width * 4;
        let imageData;
        for (let row = 0; row < prop.height; row++) {
            let srow = prop.height - 1 - row;
            imageData = ctx.createImageData(prop.width, 1);
            let start = srow * prop.width * 4;
            for (let i = 0; i < rowBytes; i++) {
                imageData.data[i] = _data[start + i];
            }
        }
        return imageData.data;
    }

    /** 加载图片 */
    public static loadImage(url: string, head: cc.Sprite) {
        if (url == "" || url == null || url == undefined) {
            head.getComponent(cc.Sprite).spriteFrame = null;
            return;
        };
        // if (!cc.sys.isNative) {
        //     return;
        // }
        if (GameMgr.dataModalMgr.webImgList[url]) {
            head.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(GameMgr.dataModalMgr.webImgList[url]);
            return;
        }
        return new Promise((resolve, reject) => {
            cc.assetManager.loadRemote(url, { ext: '.png' } || { ext: '.jpg' }, (err, res: cc.Texture2D) => {
                if (err) {
                    // console.log("headErr:" + err);
                    resolve(null);
                } else {
                    // console.log("headUl:" + url);
                    resolve(res);
                }
            });
        }).then((res: cc.Texture2D) => {
            GameMgr.dataModalMgr.webImgList[url] = res;
            if (head) {
                head.getComponent(cc.Sprite).spriteFrame = new cc.SpriteFrame(res);
            }
        })

    }


    public static numberSplitFunc(num, count) {
        let arr = [];
        let bool = true;
        if (count <= 0) {
            return num;
        }
        if (num == 0) {
            return 0;
        }
        if (num < 0) {
            bool = false;
        }
        const average = (Math.abs(num) / count) | 0;
        for (let i = 0; i < count; i++) {
            const cz = Math.abs(num) - average * count;
            if (cz !== 0 && i <= (cz - 1)) {
                if (bool) {
                    arr.unshift(average + 1)
                } else {
                    arr.unshift(-average - 1)
                }
            } else {
                if (bool) {
                    arr.unshift(average)
                } else {
                    arr.unshift(-average)
                }
            }
        }
        return arr;
    }

    /**
     * 根据剩余秒数格式化剩余时间 返回 HH:MM:SS
     * @param {Number} leftSec 
     */
    public static formatTimeForSecond(leftSec: number) {
        var timeStr = '';
        var sec = leftSec % 60;

        var leftMin = Math.floor(leftSec / 60);
        leftMin = leftMin < 0 ? 0 : leftMin;

        var hour = Math.floor(leftMin / 60);
        var min = leftMin % 60;

        // if (hour > 0) {
        timeStr += hour > 9 ? hour.toString() : '0' + hour;
        timeStr += ':';
        // }

        timeStr += min > 9 ? min.toString() : '0' + min;
        timeStr += ':';
        timeStr += sec > 9 ? sec.toString() : '0' + sec;
        return timeStr;
    }

    /**
     * 根据剩余秒数格式化剩余时间 返回 HH:MM:SS
     * @param {Number} leftSec 
     */
    public static getOffLineTime(t: number) {
        var timeStr = '';

        var leftMin = Math.floor(t / 60);
        leftMin = leftMin < 0 ? 0 : leftMin;

        var hour = Math.floor(leftMin / 60);
        var min = leftMin % 60;

        if (hour > 0) {
            timeStr += hour.toString() + "小时";
        }
        if (min > 0) {
            timeStr += min.toString() + "分钟";
        }
        return timeStr;
    }

    /**
     * @param {Number} leftSec 
     */
    public static rankGetLastTime(t: number) {
        if (t <= 0) return "";
        var timeStr = '';
        var leftSec = Math.floor(t % 60);
        var leftMin = Math.floor(t / 60);
        var leftHour = Math.floor(leftMin / 60);
        var leftDay = Math.floor(leftHour / 24);
        leftMin = leftMin % 60;
        leftHour = leftHour % 24;
        if (leftDay > 0) {
            timeStr += leftDay.toString() + "天";
        }
        if (leftHour > 0) {
            timeStr += leftHour.toString() + "时";
        } else {
            timeStr += "0时";
        }
        if (leftMin > 0) {
            timeStr += leftMin.toString() + "分";
        } else {
            timeStr += "0分";
        }
        if (leftSec >= 0) {
            if (leftSec < 10) {
                timeStr += "0" + leftSec + "秒";
            } else {
                timeStr += leftSec + "秒";
            }
        }

        return timeStr;
    }

    /**
     * 获得当前时间，返回年月日
     * @param value 
     * @returns 
     */
    public static changeTime(value: number) {
        let date = new Date(value);
        let YY = date.getFullYear();
        let MM = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        let DD = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let mm = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let ss = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();

        // 这里修改返回时间的格式
        // return YY + "-" + MM + "-" + DD + " " + hh + ":" + mm + ":" + ss;
        return YY + "-" + MM + "-" + DD
    }

    public static getTimeFormat(value: number) {
        let date = new Date(value);
        let YY = date.getFullYear();
        let MM = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        let DD = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let _temp_str = YY + "" + MM + "" + DD + "";
        _temp_str = _temp_str.slice(2);
        return _temp_str;
    }

    public static getJoinTime(value: number) {
        if (value == 0) {
            return "";
        }
        let date = new Date(value);
        let YY = date.getFullYear();
        let MM = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
        let DD = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
        let hh = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
        let mm = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
        let ss = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();

        // 这里修改返回时间的格式
        return YY + "-" + MM + "-" + DD + "\n" + hh + ":" + mm + ":" + ss;
        // return YY + "-" + MM + "-" + DD
    }


    // 获得当前时间
    public static getNowDate() {
        let myDate = new Date();
        let year = myDate.getFullYear(); // 获取当前年
        let mon = myDate.getMonth() + 1; // 获取当前月
        let date = myDate.getDate(); // 获取当前日
        let hours = myDate.getHours(); // 获取当前小时
        let minutes = myDate.getMinutes(); // 获取当前分钟
        let seconds = myDate.getSeconds(); // 获取当前秒
        let now = year + '-' + mon + '-' + date + ' ' + hours + ':' + minutes + ':' + seconds;
        return now;
    }

    // 获得当前时间时间戳
    public static getTimestamp() {
        return new Date(CocosHelper.getNowDate()).getTime();
    }

    /**
     * 倒计时  秒
     */
    public static GetTime(value: number) {
        let h = ((value / 60 / 60) | 0).toString();
        let m = ((value - (Number(h) * 60 * 60)) / 60 | 0).toString();
        let s = (value % 60).toString();
        if (Number(h) < 10) {
            h = "0" + h;
        }
        if (Number(m) < 10) {
            m = "0" + m;
        }
        if (Number(s) < 10) {
            s = "0" + s;
        }
        return h + ":" + m + ":" + s;
    }

    public static getRandomNum(n: number, m: number) {
        return (Math.random() * (m - n + 1)) + n;
    }

    /**
     * 保存数据到本地
     * @param key 键
     * @param value 值
     */
    public static setStorage(key: string, value: any) {
        if (typeof value === 'object') {
            cc.sys.localStorage.setItem(key, JSON.stringify(value));
        } else {
            cc.sys.localStorage.setItem(key, value);
        }
    }

    /**
     * 读取本地数据
     * @param key 键
     * @param parse 解析
     */
    public static getStorage(key: string, parse: boolean = true) {
        const dataString = cc.sys.localStorage.getItem(key);
        if (dataString) {
            if (parse) {
                try {
                    return JSON.parse(dataString);
                } catch {
                    return dataString;
                }
            }
            return dataString;
        }
        return null;
    }

    /**
     * 移除本地数据
     * @param key 键
     */
    public static removeStorage(key: string) {
        cc.sys.localStorage.removeItem(key);
    }

    //正则验证数字
    static checkNumber(num) {
        let patt = /^[1-9]\d*$/
        return patt.test(num);
    }

    static numPrecision(num: number) {
        let _num = num.toString().split(".")[1].length;
        if (_num > 2) {
            _num -= 2;
        } else {
            _num = 0;
        }
        // let _num_length = (num.toString().split(".")[1] || "").length;
        return _num;
    }

    public static checkPhoneFBL() {
        let size = cc.view.getFrameSize();
        if (size.width / size.height > 1.8 || size.height / size.width > 1.8) {
            return true;
        };
        return false;
    }
    //把数字转换成 千万亿这种
    public static transFromNum(num) {
        let result = "";
        let a = 0;
        if (num >= 100000000) {
            a = num / 100000000;
            result = "亿";
        } else if (num >= 10000) {
            a = num / 10000;
            result = "万";
        } else if (num >= 1000) {
            a = num / 1000;
            result = "千";
        }
        a = Math.floor(a * 100) / 100;
        return a + result;
    }
    //根据服务器差值算出当前服务器时间
    public static getCurrentTime() {
        return new Date().getTime() - GameMgr.dataModalMgr.serverDiff;
    }

    //截取名字前几位 带占位符
    public static strClamp(str: string, maxChars: number, suffix = null) {
        if (str == "") return "";
        if (str == undefined) return "";
        let toCodePoint = function (unicodeSurrogates) {
            let r = [], c = 0, p = 0, i = 0;
            while (i < unicodeSurrogates.length) {
                let pos = i;
                c = unicodeSurrogates.charCodeAt(i++);//返回位置的字符的 Unicode 编码 
                if (c == 0xfe0f) {
                    continue;
                }
                if (p) {
                    let value = (0x10000 + ((p - 0xD800) << 10) + (c - 0xDC00));
                    r.push({
                        v: value,
                        pos: pos,
                    }); //计算4字节的unicode
                    p = 0;
                } else if (0xD800 <= c && c <= 0xDBFF) {
                    p = c; //如果unicode编码在oxD800-0xDBff之间，则需要与后一个字符放在一起
                } else {
                    r.push({
                        v: c,
                        pos: pos
                    }); //如果是2字节，直接将码点转为对应的十六进制形式
                }
            }
            return r;
        }
        suffix = suffix == null ? '...' : suffix;
        maxChars *= 2;

        let codeArr = toCodePoint(str);
        let numChar = 0;
        let index = 0;
        for (let i = 0; i < codeArr.length; ++i) {
            let code = codeArr[i].v;
            let add = 1;
            if (code >= 128) {
                add = 2;
            }
            //如果超过了限制，则按上一个为准
            if (numChar + add > maxChars) {
                break;
            }
            index = i;
            //累加
            numChar += add;
        }
        if (codeArr.length - 1 == index) {
            return str;
        }
        let more = suffix ? 1 : 0;
        return str.substring(0, codeArr[index - more].pos + 1) + suffix;
    }

    /** 获得单选项索引 */
    public static getContenerindex(node: cc.Node) {
        let items = node.getComponent(cc.ToggleContainer).toggleItems;
        if (!node || !items || items.length <= 0) return;
        for (let i = 0; i < items.length; i++) {
            let item = items[i];
            if (item.isChecked) {
                return i;
            }
        }
        return -1;
    }

    //获取多个选项
    public static getMultiToggleSelect(group) {
        let children = group.children;
        let toggles = [];
        let selected = [];
        for (let index = 0; index < children.length; index++) {
            let element = children[index];
            element = element.getComponent(cc.Toggle)
            if (element) {
                toggles.push(element);
                if (element.isChecked) {
                    selected.push(element);
                }
            }
        }
        let ret = [];
        selected.forEach((element) => {
            ret.push(toggles.indexOf(element));
        });
        return ret;
    }

    //恢复选项
    public static setToggleSelect(group, indexs) {
        let children = group.children;

        let toggles = [];
        for (let index = 0; index < children.length; index++) {
            let element = children[index];
            element = element.getComponent(cc.Toggle);
            if (element) {
                toggles.push(element);
            }
        }
        for (let i = 0; i < toggles.length; i++) {
            let ele = toggles[i];
            if (indexs.indexOf(i) > -1) {
                ele.isChecked = true;
            } else {
                ele.isChecked = false;
            }
        }
    }
    //重启游戏
    public static reStartGame() {
        cc.audioEngine.stopMusic();
        cc.game.restart();
    }

    //把一串字符串转换成1个字一行
    public static convertText(str: string) {
        let newStr = "";
        for (let i = 0; i < str.length; i++) {
            if (i != 0) {
                newStr += "\n" + str[i];
            } else {
                newStr += str[i];
            }
        }
        return newStr;
    }
    //获取对象size
    public static getObjetSize(data) {
        let num = 0;
        for (let key in data) {
            num++;
        }
        return num;
    }

    //得到校准后的本地时间
    public static getServerTime() {
        return cc.sys.now() - GameMgr.dataModalMgr.serverDiff;
    }

    public static setRoleSP(path: string, icon: sp.Skeleton) {
        return new Promise((resolve, reject) => {
            cc.resources.load(path, sp.SkeletonData, (err, res: sp.SkeletonData) => {
                if (err) {
                    resolve(null);
                } else {
                    resolve(res);
                }
            })
        }).then((res: sp.SkeletonData) => {
            icon.skeletonData = res;
            icon.setAnimation(0, "Stand", true);
        })
    }

    public static setHorseSP(path: string, icon: sp.Skeleton) {
        return new Promise((resolve, reject) => {
            cc.resources.load(path, sp.SkeletonData, (err, res: sp.SkeletonData) => {
                if (err) {
                    resolve(null);
                } else {
                    resolve(res);
                }
            })
        }).then((res: sp.SkeletonData) => {
            icon.skeletonData = res;
            icon.setAnimation(0, "idle", true);
        })
    }

    public static setRoleIcon(path: string, icon: cc.Sprite) {
        return new Promise((resolve, reject) => {
            cc.resources.load(path, (err, res: cc.Texture2D) => {
                if (err) {
                    resolve(null);
                } else {
                    resolve(res);
                }
            })
        }).then((res: cc.Texture2D) => {
            icon.spriteFrame = new cc.SpriteFrame(res);
        })
    }

    public static setAdIconOrGoldIcon(isAd, icon: cc.Sprite) {
        return new Promise((resolve, reject) => {
            if (isAd) {
                cc.resources.load("Items/ad", (err, res: cc.Texture2D) => {
                    if (err) {
                        resolve(null);
                    } else {
                        resolve(res);
                    }
                })
            } else {
                cc.resources.load("Items/4", (err, res: cc.Texture2D) => {
                    if (err) {
                        resolve(null);
                    } else {
                        resolve(res);
                    }
                })
            }

        }).then((res: cc.Texture2D) => {
            icon.spriteFrame = new cc.SpriteFrame(res);
        })
    }

    public static setItemIcon(path: string, icon: cc.Sprite) {
        return new Promise((resolve, reject) => {
            cc.resources.load(path, (err, res: cc.Texture2D) => {
                if (err) {
                    resolve(null);
                } else {
                    resolve(res);
                }
            })
        }).then((res: cc.Texture2D) => {
            icon.spriteFrame = new cc.SpriteFrame(res);
        })
    }
    //设置奖励Icon
    public static setRewardIcon(data: any, icon: cc.Sprite) {
        if (data.type == 1) {//货币
            this.setItemIcon("icons/items/huobi" + data.capitalType, icon);
        } else if (data.type == 2) {//道具
            let itemData = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
            if (!itemData) return;
            this.setItemIcon("icons/items/" + itemData.icon, icon);
        }
    }
    //获取奖励名称
    public static getRewardName(data: any) {
        if (data.type == 1) {//货币
            return this.getHuoBiName(data.capitalType);
        } else if (data.type == 2) {//道具
            let itemData = GameMgr.dataModalMgr.getItemInfoById(data.itemId);
            if (!itemData) return "";
            return itemData.itemName;
        }
    }

    //获取货币名称
    public static getHuoBiName(capitalType: number) {
        let nameStr = "";
        switch (capitalType) {
            case 1:
                nameStr = "铜币";
                break;
            case 2:
                nameStr = "金币";
                break;
            case 3:
                nameStr = "龙驹玉";
                break;
            case 5:
                nameStr = "";
                break;
        }
        return nameStr;
    }

    public static transformMoney(num: number, isUp: boolean = true) {
        if (num < 100000) {
            return num;
        } else {
            let rsl = num / 10000;
            if (isUp) {
                rsl = Math.ceil(rsl * 100) / 100;
            } else {
                rsl = Math.floor(rsl * 100) / 100;
            }
            return rsl + "万";
        }
    }

    public static keepFourDecimalPoints(num: number, len?: number) {
        if (!len) {
            len = 2;
        }
        let result = parseFloat(num.toFixed(len + 1).slice(0, -1));
        return result
    }
    //扣除背包数据 一般用于删除道具
    public static subBagItem(bagData, item) {
        for (let i = 0; i < bagData.length; i++) {
            let ele = bagData[i];
            if (ele.itemId == item.itemId) {
                ele.number -= item.number;
                if (ele.number <= 0) {
                    bagData.splice(i, 1);
                }
                break;
            }
        }
    }
    //添加背包数据 一般增加道具
    public static addBagItem(bagData, item) {
        let hasIt = false;
        for (let i = 0; i < bagData.length; i++) {
            let ele = bagData[i];
            if (ele.itemId == item.itemId) {
                ele.number += item.number;
                hasIt = true;
                break;
            }
        }
        if (!hasIt) {
            bagData.push(item);
        }
    }

    public static getCanShowName(name) {
        if (name) {
            name = name.replace(/交易/g, "*");
        }
        return CocosHelper.strClamp(name, 2, "...");
    }

    public static getChouQianResult(arr) {
        let resut = 0;
        arr.forEach(element => {
            if (element == 1) {
                resut++;
            }
        });
        return resut;
    }
}

