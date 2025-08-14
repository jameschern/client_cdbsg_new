
export class TaskMgr {
    public ap = 0;//奖励进度
    public apInfo = {};//奖励目标值
    public taskList = [];//任务列表

    private static _instance: TaskMgr = null;

    public static get ins() {
        if (this._instance == null) {
            this._instance = new TaskMgr();
        }
        return this._instance;
    }
    
    

}

