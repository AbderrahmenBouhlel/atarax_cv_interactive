var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
import State from "../../core/state/State.js";
let ContactPage = class ContactPage extends BaseComponent {
    pageState = {
        email: "atarax@gmail.com",
        telephone: "+1234567890",
        location: "123 Main St, Anytown, USA",
        github: "github.com/yourname",
        linkedin: "linkedin.com/in/yourname"
    };
    inputs = new State({
        name: "",
        email: "",
        message: ""
    });
    onSubmit([event]) {
        console.log("Form submission triggered");
        console.log(event);
        const currentInputs = this.inputs.get();
        console.log("Form Submitted with data: ", currentInputs);
        // Here you can add your form submission logic (e.g., send data to a server)
    }
    onInputChange([event]) {
        const target = event.target;
        const name = target.name;
        const value = target.value;
        const currentInputs = this.inputs.get();
        currentInputs[name] = value;
        this.inputs.set(currentInputs);
        console.log("Input Changed: ", this.inputs.get());
    }
};
ContactPage = __decorate([
    CmpLifeCycle({
        html: '/html/contact/contact.html',
        css: '/css/contact/contact.css',
        tag: 'contact-page'
    })
], ContactPage);
export default ContactPage;
//# sourceMappingURL=contact.js.map