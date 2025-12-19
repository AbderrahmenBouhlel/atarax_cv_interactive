import BaseComponent from "../../core/Components/BaseComponent.js";
import CmpLifeCycle from "../../core/decorators/CmpLifeCycle.js";
import State from "../../core/state/State.js";


type contactPageState = {
    email: string;
    telephone: string;
    location: string;
    github: string;
    linkedin: string;
}

type contactPageInputs = {
    name:string,
    email:string,
    message:string
}


@CmpLifeCycle({
    html: '/html/contact/contact.html',
    css: '/css/contact/contact.css',
    tag: 'contact-page'
})
export default class ContactPage extends BaseComponent {
    pageState :contactPageState = {
        email: "atarax@gmail.com",
        telephone: "+1234567890",
        location: "123 Main St, Anytown, USA",
        github: "github.com/yourname",
        linkedin: "linkedin.com/in/yourname"
    }


    inputs: State<contactPageInputs> = new State<contactPageInputs>({
        name: "",
        email: "",
        message: ""
    });



    onSubmit([event]: [Event]){
        console.log("Form submission triggered");
        console.log(event)
        const currentInputs = this.inputs.get();
        console.log("Form Submitted with data: ", currentInputs);
        // Here you can add your form submission logic (e.g., send data to a server)
    }


    onInputChange([event]: [Event]){
        const target = event.target as HTMLInputElement | HTMLTextAreaElement;
        const name = target.name;
        const value = target.value;
        const currentInputs = this.inputs.get();
        (currentInputs as any)[name] = value;
        this.inputs.set(currentInputs);
        console.log("Input Changed: ", this.inputs.get());
    }

}