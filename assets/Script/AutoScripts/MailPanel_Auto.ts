
import ButtonPlus from "./../Common/Components/ButtonPlus"

const {ccclass, property} = cc._decorator;
@ccclass
export default class MailPanel_Auto extends cc.Component {
	@property(ButtonPlus)
	Delete: ButtonPlus = null;
	@property(ButtonPlus)
	Receive: ButtonPlus = null;
	@property(ButtonPlus)
	Close: ButtonPlus = null;
 
}