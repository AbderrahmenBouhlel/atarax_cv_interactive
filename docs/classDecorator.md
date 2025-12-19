

a classe is just a special function object that have prototype object which contains all method declared for that class
a classe have a type : new (...args: any[]) => ClasseType (represented by typescript) 
ex : classe User have type: new (name:String ) => User


the keyword this used inside those method refere to the caller : it will be resolved at calltime 
behind the scene at runtime a CallFrame will be cretaed which represent the method call , that CallFrame looks like :
CallFrame {
  this: callerobjRef,
  arguments: [],
  locals: {},
  scope: ...
}
-> soo now when that call is excuted any usage of "this" will be resolved from that frame 

- calling user.greet() : this-> user
- calling other.greet() : this-> other
- calling greet() : this-> undefined 



a classe decorator is a specifc kind of function that will take as parameter the construtor function of the classe its upplied to 
- we can add methods to that class by adding to the prototype , 
- inside those method we can assign new attibutes for the instance (that will be cretaed and assigned in the runtime when instance is created and that methods is invoked)
-> we can CRUD methods , apply chnages to the instance attibutes (directly in the methods ) (as "this" keyword will refer to the instance it call it )


if that decorator retrun somthing -> it will replace the class its self (we can retrun new class based on the original class constractor and prototype)
-> this allow to chnage the constrator behaviour
-> only this way we can override and chnage the constractor bhaviour of a class 
! changine the ctor.prototype.constractor will not affect how the constractor works ( the same prevous constractor will be called )


if decorator dont return anything   then the same classe declared by the develloper will be used  (we use this mainly whene we dont want to change the constractor behaviour , just some methods etc )



ex :

1- function AddSayHiDeco(ctor: Function) {
  ctor.prototype.sayHi = function () {
    console.log("Hi, my name is", this.name);
  };
}


2 -
function WithTimestamp<T extends new (...args: any[]) => any>(Ctor: T) {
  return class extends Ctor {
    createdAt = new Date();

    constructor(...args: any[]) {
      super(...args); // call original constructor
      console.log("New instance created at:", this.createdAt);
    }
  };
}



// @CompLifeCycle 
is a decorator developped by team ATARAX 
it attach behaviours for the Compoennt  and abstarct the logic of mounting the component (loading the html , css in the dom ) , binding the compoent logic (.ts) to the compoentn squelete (.html) , also the logic of unbind (which clear any callback , eventlistner attached for that component (in the dom) )


-> it make developping easy , more structured 
->  sepratation of concerns and scalabilty: develloper now just specify the compoent .html , .css associted files path (from public dir) and concetrate on logic 
-> inspired by angular but develloped from scratch by team atarax
-> its open for updated and scalbility 


export default function ComLifeCycle(config: { html: string; css: string }) {
    return function<T extends Constructor<BaseComponent>>(constructor: T) {
        const EnhancedeClass =  class extends constructor {
            async mount(container: HTMLElement): Promise<void> {
                if (!container) {
                    throw new Error(`container is required in mount method`);
                }
                this.rootElement = container;

                // Load CSS (once)
                if (!document.querySelector(`link[href="${config.css}"]`)) {
                    const link = document.createElement("link");
                    link.rel = "stylesheet";
                    link.href = config.css;
                    document.head.appendChild(link);
                }

                // Load HTML
                const html = await (await fetch(config.html)).text();
                container.innerHTML = html;

                // Access binder directly - it's protected so accessible here
                this.binder.bind(this.rootElement);
            }
            async unmount(): Promise<void> {
                this.binder.unbind();
                this.rootElement?.remove();
                this.rootElement = null; // Clear the reference
            }
        };
        return EnhancedeClass as T;
    };
}

