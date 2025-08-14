import SharePanel_Auto from "../../../AutoScripts/SharePanel_Auto";
import { ModalType } from "../../../Common/Struct";
import { ModalOpacity } from "../../../Common/SysDefine";
import { UIWindow } from "../../../Common/UIForm";
import GameMgr from "../../../Manager/GameMgr";
import { NativeMgr } from "../../../Manager/NativeMgr";

const { ccclass, property } = cc._decorator;

@ccclass
export default class SharePanel extends UIWindow {
    view: SharePanel_Auto

    @property(cc.Camera)
    camereCapture: cc.Camera = null;
    private _texture;
    private _picData: Uint8Array;
    private _width: number = 0;
    private _height: number = 0;
    modalType = new ModalType(ModalOpacity.OpacityFull);

    start() {
        this.view.CloseBtn.addClick(() => {
            this.onClose();
        }, this);
        this.view.PhotoBtn.addClick(() => {
            this.onCapture();
            this.saveFile(this._picData);
        }, this);
        this.view.shareBtn.addClick(() => {
            this.onCapture();
            this.saveFile(this._picData);
        }, this);
        this.view.WechatBtn.addClick(() => {
            this.onCapture();
            this.shareFile(this._picData, "1");
        }, this);
        this.view.PengYouQuanBtn.addClick(() => {
            this.onCapture();
            this.shareFile(this._picData, "2");
        }, this);
        let ctx: cc.Graphics = this.view.QR1.addComponent(cc.Graphics);
        // let ctx2: cc.Graphics = this.view.QR2.addComponent(cc.Graphics);
        // let ctx3: cc.Graphics = this.view.QR3.addComponent(cc.Graphics);
        let addr = GameMgr.dataModalMgr.shareUrl + GameMgr.dataModalMgr.userInfo.userNo;
        this.createQR(ctx, addr, this.view.QR1);
        // this.createQR(ctx2, addr, this.view.QR2);
        // this.createQR(ctx3, addr, this.view.QR3);
        this.view.NameLab1.string = `我的邀请码:${GameMgr.dataModalMgr.userInfo.userNo}`;
        // this.view.NameLab2.string = `我的邀请码:${GameMgr.dataModalMgr.userInfo.userNo}`;
        // this.view.NameLab3.string = `我的邀请码:${GameMgr.dataModalMgr.userInfo.userNo}`;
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
        let _node = this.screenShot(this.view.contentNode);
        this._width = this.view.contentNode.width;
        this._height = this.view.contentNode.height;
    }

    /**
     * 截图
     * @param targetNode  截图目标节点，如果为null则表示截全屏
     * @returns 返回截屏图片的node
     */
    screenShot(targetNode: cc.Node = null) {
        //创建新的texture
        let texture = new cc.RenderTexture();
        texture.initWithSize(cc.winSize.width, cc.winSize.height)
        // texture.initWithSize(cc.winSize.width, cc.winSize.height, (cc.game as any)._renderContext.STENCIL_INDEX8);
        //创建新的spriteFrame
        let spriteFrame = new cc.SpriteFrame();
        let nodeX = cc.winSize.width / 2 + targetNode.x - targetNode.width / 2;
        let nodeY = cc.winSize.height / 2 + targetNode.y - targetNode.height / 2;
        let nodeWidth = targetNode.width;
        let nodeHeight = targetNode.height;
        // console.log(nodeX, nodeY, nodeWidth, nodeHeight)
        if (targetNode == null) {
            spriteFrame.setTexture(texture);
        } else {
            //只显示node部分的图片
            spriteFrame.setTexture(texture, new cc.Rect(nodeX, nodeY, nodeWidth, nodeHeight));
        }

        //创建新的node
        let node = new cc.Node();
        let sprite = node.addComponent(cc.Sprite);
        sprite.spriteFrame = spriteFrame;
        //截图是反的，这里将截图scaleY取反，这样就是正的了
        sprite.spriteFrame.setFlipY(true);
        this.camereCapture.targetTexture = texture;
        this.camereCapture.render();
        this.camereCapture.targetTexture = null;
        let data = texture.readPixels(null, nodeX, nodeY, nodeWidth, nodeHeight);
        this._picData = this.filpYImage(data, nodeWidth, nodeHeight);
        return node;
    }

    captureAction(capture) {
        let scaleAction = cc.scaleTo(1, 0.5);
        let targetPos = cc.v2(this.node.width / 2 + capture.width / 2 - 80, this.node.height / 2 + capture.height / 2 - 100);
        let moveAction = cc.moveTo(1, targetPos);
        let spawn = cc.spawn(scaleAction, moveAction);
        capture.runAction(spawn);
        let blinkAction = cc.blink(0.1, 1);
        // scene action
        this.node.runAction(blinkAction);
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
        }
    }
    shareFile(picData, type) {
        if (CC_JSB) {
            let filePath = jsb.fileUtils.getWritablePath() + 'render_to_sprite_image.png';
            cc.log(filePath)
            //@ts-ignore
            let success = jsb.saveImageData(picData, this._width, this._height, filePath)
            if (success) {
                // console.log("save image data success, file: " + filePath);
                if (cc.sys.os == cc.sys.OS_ANDROID) {
                    NativeMgr.callNativeClass("AppActivity", "shareImage", filePath, type);
                } else if (cc.sys.os == cc.sys.OS_IOS) {
                    NativeMgr.callNativeClass("AppController", "shareImage", filePath, type);
                }

            }
            else {
            }
        }
    }

    onClose() {
        this.closeSelf();
    }
}
