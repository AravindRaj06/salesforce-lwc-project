import { LightningElement,wire,track } from 'lwc';
import {CurrentPageReference } from 'lightning/navigation';
import getAllTasks from '@salesforce/apex/UtilityClass.getAllTasks';

export default class TaskDashboard extends LightningElement {

    projectId;
    @track task = [];
    @wire(CurrentPageReference) 
    setCurrentPageReference(currentPageReference) {
        if (currentPageReference && currentPageReference.state && currentPageReference.state.c__projectId){
            this.projectId = currentPageReference.state.c__projectId;
            console.log('projectId' , this.projectId);
        }
    }

    @wire(getAllTasks,{projectId:'$projectId'})
    wiredResult({data,error}){
        if(data){
        this.task = data;
        }
        console.log('taks' , JSON.stringify(this.task));
    }

    get notStarted(){
    let notstsrted = this.task.filter(
        item => item.Status__c === 'Not Started'
    );
   // console.log('not started' ,notstsrted)
    return notstsrted;
}
  get inProgress(){
    let inprog = this.task.filter(
        item => item.Status__c === 'In Progress'
    );
   // console.log('not started' ,notstsrted)
    return inprog;
}
  get blocked(){
    let block = this.task.filter(
        item => item.Status__c === 'Blocked'
    );
   // console.log('not started' ,notstsrted)
    return block;
}
  get inReview(){
    let inrev = this.task.filter(
        item => item.Status__c === 'In Review'
    );
   // console.log('not started' ,notstsrted)
    return inrev;
}
  get completed(){
    let comp = this.task.filter(
        item => item.Status__c === 'Completed'
    );
   //console.log('not started' ,notstsrted)
    return comp;
}
  get cancelled(){
    let cance = this.task.filter(
        item => item.Status__c === 'Cancelled'
    );
    
    return cance;
}
}