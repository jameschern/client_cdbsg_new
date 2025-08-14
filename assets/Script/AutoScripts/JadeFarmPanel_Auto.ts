
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class JadeFarmPanel_Auto extends cc.Component {
	@property(cc.Node)
	jadeNodes: cc.Node = null;
	@property(ButtonPlus)
	close: ButtonPlus = null;
	@property(ButtonPlus)
	onClickGather: ButtonPlus = null;
	@property(ButtonPlus)
	privilege: ButtonPlus = null;
	@property(cc.Label)
	privilegeLabel: cc.Label = null;
	@property(ButtonPlus)
	description: ButtonPlus = null;
	@property(cc.Node)
	GameplayDescription: cc.Node = null;
	@property(ButtonPlus)
	closeGameplayDescription: ButtonPlus = null;
 
}