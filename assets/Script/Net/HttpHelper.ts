
const { ccclass, property } = cc._decorator;

@ccclass
class HttpHelper {

    public urlAddress: string = "";
    public _timeOut: any;
    /**
     * get请求
     * @param {string} url 
     * @param {function} callback 
     */
    public httpGet(path, data, callback) {
        let xhr = cc.loader.getXMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status == 200) {
                let respone = xhr.responseText;
                // cc.log("httpGet response:" + respone)
                let rsp = JSON.parse(respone);
                callback(rsp);
            } else if (xhr.readyState === 4 && xhr.status == 401) {
                // cc.log("httpGet response:", xhr.readyState);
            } else {
                // cc.log("httpGet response:" + xhr.readyState);
            }
        };
        // cc.log("get url ", url);
        var str = "?";
        for (var k in data) {
            if (str != "?") {
                str += "&";
            }
            str += k + "=" + data[k];
        }
        let url = this.urlAddress + path + str;
        xhr.open('GET', url, true);
        xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
        xhr.setRequestHeader('Access-Control-Allow-Methods', 'GET, POST');
        xhr.setRequestHeader('Access-Control-Allow-Headers', 'x-requested-with,content-type,authorization');
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.timeout = 8000;// 8 seconds for timeout
        xhr.send();
    }

    public httpGetForAddress(address, path, data, callback) {
        let xhr = cc.loader.getXMLHttpRequest();
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status == 200) {
                let respone = xhr.responseText;
                // cc.log("httpGet response:" + respone)
                let rsp = JSON.parse(respone);
                callback(rsp);
            } else if (xhr.readyState === 4 && xhr.status == 401) {
                // cc.log("httpGet response:", xhr.readyState);
            } else {
                // cc.log("httpGet response:" + xhr.readyState);
            }
        };
        // cc.log("get url ", url);
        var str = "?";
        for (var k in data) {
            if (str != "?") {
                str += "&";
            }
            str += k + "=" + data[k];
        }
        let url = address + path + str;
        xhr.open('GET', url, true);
        xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
        xhr.setRequestHeader('Access-Control-Allow-Methods', 'GET, POST');
        xhr.setRequestHeader('Access-Control-Allow-Headers', 'x-requested-with,content-type,authorization');
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.timeout = 8000;// 8 seconds for timeout
        xhr.send();
    }

    /**
     * post请求
     * @param {string} url 
     * @param {object} params 
     * @param {function} callback 
     */
    public httpPost(path, data, callback) {
        clearTimeout(this._timeOut);
        let xhr = cc.loader.getXMLHttpRequest();
        let self = this;
        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4 && xhr.status == 200) {
                let respone = xhr.responseText;
                // cc.log("response:", respone);
                let rsp = JSON.parse(respone);
                callback(rsp);
                clearTimeout(self._timeOut);
            } else {
                // cc.log("httpPost response error ", xhr.readyState);
            }
        };
        xhr.onerror = function (e) {
            callback({ code: 0 });
            clearTimeout(self._timeOut);
        }

        this._timeOut = setTimeout(() => {
            callback({ code: 0 });
        }, 8000);
        var str = "?";
        for (var k in data) {
            if (str != "?") {
                str += "&";
            }
            str += k + "=" + data[k];
        }
        let url = this.urlAddress + path + str;
        console.log(url)
        xhr.open('POST', url, true);
        xhr.setRequestHeader('Access-Control-Allow-Origin', '*');
        xhr.setRequestHeader('Access-Control-Allow-Methods', 'GET, POST');
        xhr.setRequestHeader('Access-Control-Allow-Headers', 'x-requested-with,content-type');
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.timeout = 8000;// 8 seconds for timeout
        // cc.log("send:", JSON.stringify(params))
        xhr.send();
        if (cc.sys.isNative) {
            xhr.setRequestHeader("Accept-Encoding", "gzip,deflate");
        }
    }
}

export default new HttpHelper();
