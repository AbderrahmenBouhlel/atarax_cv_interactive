import BaseComponent from "../../core/Components/BaseComponent.js";
import State from "../../core/state/State.js";
type contactPageState = {
    email: string;
    telephone: string;
    location: string;
    github: string;
    linkedin: string;
};
type contactPageInputs = {
    name: string;
    email: string;
    message: string;
};
export default class ContactPage extends BaseComponent {
    pageState: contactPageState;
    inputs: State<contactPageInputs>;
    onSubmit([event]: [Event]): void;
    onInputChange([event]: [Event]): void;
}
export {};
//# sourceMappingURL=contact.d.ts.map