
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class FriendPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	btn_close: ButtonPlus = null;
	@property(cc.Label)
	day_proffer: cc.Label = null;
	@property(cc.Label)
	total_proffer: cc.Label = null;
	@property(cc.Label)
	receive_proffer: cc.Label = null;
	@property(ButtonPlus)
	btn_receive: ButtonPlus = null;

	@property(cc.Label)
	friend_all: cc.Label = null;
	@property(cc.Label)
	friend_skill: cc.Label = null;
	@property(cc.Label)
	friend_cultivate: cc.Label = null;

	@property(cc.Toggle)
	toggle1: cc.Toggle = null;
	@property(cc.Toggle)
	toggle2: cc.Toggle = null;
	@property(cc.Toggle)
	toggle3: cc.Toggle = null;
	@property(ButtonPlus)
	btn_search: ButtonPlus = null;
	@property(cc.EditBox)
	search_id: cc.EditBox = null;

	@property(ButtonPlus)
	friend_list: ButtonPlus = null;

	@property(cc.Label)
	day_receive: cc.Label = null;
	@property(cc.Label)
	total_receive: cc.Label = null;
	
	@property(cc.Node)
	friend_info: cc.Node = null;

	@property(cc.Node)
	inviter_info: cc.Node = null;
	@property(cc.Node)
	inviter_icon: cc.Node = null;
	@property(cc.Label)
	inviter_name: cc.Label = null;
	@property(cc.Label)
	inviter_id: cc.Label = null;
	@property(cc.Label)
	inviter_code: cc.Label = null;
	@property(ButtonPlus)
	btn_copy_code: ButtonPlus = null;
	@property(ButtonPlus)
	btn_invite: ButtonPlus = null;
	

 
}