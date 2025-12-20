import type BaseComponent from "../Components/BaseComponent.js";
import { DataBindDirective } from "./binders/directives/DataBindDirective.js";
import  DataComponentDirective from "./binders/directives/DataComponentDirective.js";
import DataForDirective from "./binders/directives/DataForDirective.js";

import DataIfDirective from "./binders/directives/DataIfDirective.js";
import DataOnClickDirective from "./binders/directives/DataOnClickDirective.js";
import DataRouterViewDirective from "./binders/directives/DataRouterViewDirective.js";

import ContextStack from "./context/ContextStack.js";


export default class Binder {

    public rootElement: HTMLElement | null = null;

    public dataBindDirective :DataBindDirective; 
    public dataOnClickDirective: DataOnClickDirective ;
    public dataForDirective: DataForDirective ;
    public dataIfDirective:DataIfDirective;
    public dataComponentDirective: DataComponentDirective;
    public dataRouterViewDirective: DataRouterViewDirective;

    public contextStack: ContextStack;
    public component: BaseComponent;

    private scheduled: boolean = false;

    constructor(component:BaseComponent) {
        this.contextStack = new ContextStack(component);
        this.component = component;
        this.dataBindDirective = new DataBindDirective(this);
        this.dataOnClickDirective = new DataOnClickDirective();
        this.dataForDirective = new DataForDirective(this);
        this.dataIfDirective = new DataIfDirective(this);
        this.dataComponentDirective = new DataComponentDirective(this);
        
        // this the bootstrap directive for the router
        this.dataRouterViewDirective = new DataRouterViewDirective(this);
    }


    initialize(root: HTMLElement) {
        this.rootElement = root;

        this.bind(this.rootElement);
    }

   

    bind( element: HTMLElement){
        // 0/ handle data-router-view bootstrap directive
        this.dataRouterViewDirective.bind(element);


        // 1/ handle data-component attributes
        this.dataComponentDirective.bind(element);

        // 2/ handle data-if attributes
        this.dataIfDirective.bind(element);

        // 3/ handle data-bind attributes , ignore any data-for elements
        this.dataBindDirective.bind(element);

        // 4/ handle data-on-click attributes , ignore any data-for elements
        this.dataOnClickDirective.bind( element, this.contextStack);

        // 5/ handle data-for attributes
        // keep only elements that dont have a  parent(ancestor) with data-fro attribute
        this.dataForDirective.bind(element);
    }

    unbind() {
        // Need to find elements again to unbind them
        this.dataComponentDirective.unbind();
        this.dataIfDirective.unBind();
        this.dataOnClickDirective.unbind();
        this.dataBindDirective.unBind();
        this.dataForDirective.unbind();

        this.dataRouterViewDirective.unBind();
    }

    // schedule a change detection cycle
    // ensure only one change detection cycle happen in one tick
    public schedularChangeDetection(){
        if (this.scheduled) return;
        this.scheduled = true;
        queueMicrotask(()=>{
            this.scheduled  = false;
            this.runChangeDetection();
        });
    }


    // this method run a change detection cycle : by building a fresh tree from the orginal skeleton
    // then bind it with the updated context values
    // and finally replace the old tree with the new one
    private runChangeDetection(){
        if (!this.rootElement) return;
        this.bind(this.rootElement);
    }
    
}



