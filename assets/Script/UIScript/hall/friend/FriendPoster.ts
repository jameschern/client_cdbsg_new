import ButtonPlus from "../../../Common/Components/ButtonPlus";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";
import CocosHelper from "../../../Utils/CocosHelper";

const { ccclass, property } = cc._decorator;

@ccclass
export default class FriendPoster extends UIWindow {

    @property(ButtonPlus)
    btn_close: ButtonPlus = null;
    @property(cc.Node)
    inviter_icon: cc.Node = null;
    @property(cc.Label)
    inviter_name: cc.Label = null;
    @property(cc.Label)
    inviter_id: cc.Label = null;
    @property(ButtonPlus)
    btn_friend: ButtonPlus = null;
    @property(ButtonPlus)
    wx_circle: ButtonPlus = null;
    @property(ButtonPlus)
    btn_save: ButtonPlus = null;

    @property(cc.Node)
    contentNode: cc.Node = null;
    @property(cc.Node)
    QR1: cc.Node = null;

    @property(cc.Sprite)
    show: cc.Sprite = null;
    private _picData: Uint8Array;
    private _width: number = 0;
    private _height: number = 0;



    onLoad() {
        this.initNetEvents();
        this.bindBtnEvents();
        // this.getFriendInfo();
    }

    start() {
        let ctx: cc.Graphics = this.QR1.addComponent(cc.Graphics);
        let addr = GameMgr.dataModalMgr.shareUrl + GameMgr.dataModalMgr.userInfo.userNo;
        this.createQR(ctx, addr, this.QR1);
    }
    public onShow(params: any): void {
        this.inviter_name.string = params.name;
        this.inviter_id.string = params.userNo;
        if (params.headImageUrl && params.headImageUrl.length != 0)
            CocosHelper.loadImage(params.headImageUrl, this.inviter_icon.getComponent(cc.Sprite));
    }

    public createQR(ctx: cc.Graphics, url: string, qrnode: cc.Node) {
        //@ts-ignore
        let qrcode: QRCode = new QRCode(-1, QRErrorCorrectLevel.H);

        qrcode.addData(url);
        qrcode.make();

        ctx.fillColor = cc.Color.BLACK;

        //块宽高
        let tileW = qrnode.width / qrcode.getModuleCount();
        let tileH = qrnode.height / qrcode.getModuleCount();

        // 用Graphics画二维码
        for (let row = 0; row < qrcode.getModuleCount(); row++) {
            for (let col = 0; col < qrcode.getModuleCount(); col++) {
                if (qrcode.isDark(row, col)) {
                    // ctx.fillColor = cc.Color.BLACK;
                    let w = (Math.ceil((col + 1) * tileW) - Math.floor(col * tileW));
                    let h = (Math.ceil((row + 1) * tileW) - Math.floor(row * tileW));
                    ctx.rect(Math.round(col * tileW) - qrnode.width / 2, Math.round(row * tileH) - qrnode.height / 2, w, h);
                    ctx.fill();
                }
            }
        }
    }

    onCapture() {
        this.screenShot(this.contentNode);
        this._width = this.contentNode.width;
        this._height = this.contentNode.height;
    }

    /**
     * 截图
     * @param targetNode  截图目标节点，如果为null则表示截全屏
     * @returns 返回截屏图片的node
     */
    screenShot(node: cc.Node = null) {
        const camera = node.addComponent(cc.Camera);
        camera.cullingMask = 0xffffffff;
        camera.alignWithScreen = false
        camera.ortho = true
        camera.orthoSize = node.height / 2

        const texture = new cc.RenderTexture();
        //@ts-ignore
        texture.initWithSize(node.width, node.height, cc.gfx.RB_FMT_S8);
        camera.targetTexture = texture;
        camera.render(node);
        node.removeComponent(cc.Camera);
        this._picData = this.filpYImage(texture.readPixels(), texture.width, texture.height)
        // this.show.spriteFrame = new cc.SpriteFrame(texture)
    }

    filpYImage(data, width, height) {
        let buff = new ArrayBuffer(width * height * 4);
        let picData = new Uint8Array(buff)
        let rowBytes = width * 4
        for (let row = 0; row < height; row++) {
            let srow = height - 1 - row
            let start = srow * width * 4
            let reStart = row * width * 4

            for (let i = 0; i < rowBytes; i++) {
                picData[reStart + i] = data[start + i]
            }
        }
        return picData
    }

    saveFile(picData) {
        if (CC_JSB) {
            let filePath = jsb.fileUtils.getWritablePath() + 'render_to_sprite_image.png';
            //@ts-ignore
            let success = jsb.saveImageData(picData, this._width, this._height, filePath)
            if (success) {
                // console.log("save image data success, file: " + filePath);
                if (cc.sys.os == cc.sys.OS_ANDROID) {
                    NativeMgr.callNativeClass("AppActivity", "saveImageToGallery", filePath);
                } else if (cc.sys.os == cc.sys.OS_IOS) {
                    NativeMgr.callNativeClass("AppController", "saveImageToGallery", filePath);
                }
            }
            else {
                // console.log("save image data failed!");
            }
        } else {
            // 创建离屏Canvas
            const offscreenCanvas = document.createElement('canvas');
            offscreenCanvas.width = this._width;
            offscreenCanvas.height = this._height;
            const ctx = offscreenCanvas.getContext('2d');

            if (!ctx) {
                throw new Error('无法获取2D上下文');
            }

            const imageData = ctx.createImageData(this._width, this._height);
            imageData.data.set(this._picData);
            ctx.putImageData(imageData, 0, 0)
            let dataUrl = offscreenCanvas.toDataURL('image/png')
            const link = document.createElement('a');
            link.download = 'test.png';
            link.href = dataUrl;

            // 模拟点击下载
            const event = document.createEvent('MouseEvents');
            event.initMouseEvent('click', true, false, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
            link.dispatchEvent(event);

            // 清理
            setTimeout(() => {
                URL.revokeObjectURL(link.href);
            }, 100);
        }
    }

    initNetEvents() {

    }

    bindBtnEvents() {
        this.btn_close.addClick(() => {
            this.closeSelf();
        }, this);

        this.btn_friend.addClick(() => {
            console.log('分享到微信好友');
        }, this);

        this.wx_circle.addClick(() => {
            console.log('分享到微信朋友圈');
        }, this);

        this.btn_save.addClick(() => {
            // console.log('保存到相册')
            this.onCapture()
            this.saveFile(this._picData);
        }, this);
    }

    // update (dt) {}
}
