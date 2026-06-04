import { LightningElement } from 'lwc';
import { wire } from 'lwc';
import getAllProjects from '@salesforce/apex/UtilityClass.getAllProjects';
import { NavigationMixin } from 'lightning/navigation';
import { refreshApex } from '@salesforce/apex';

export default class ProjectDashboard extends NavigationMixin(LightningElement) {

    projects;
    wiredAccountsResult;

  

    @wire(getAllProjects)
    wiredAccounts(result) {
        this.wiredAccountsResult = result;
        const { data, error } = result;
        if (result.data) {
            this.projects = result.data;
            console.log('projects', this.projects);
        }
        else if (result.error) {
            this.projects = undefined;

        }
    }

    get projectsWithStatus() {
        if (!this.projects) return [];

        return this.projects.map(project => {
            let cssClass = 'slds-theme_neutral'; // Default gray
            const status = project.Status__c ? project.Status__c.toLowerCase() : '';

            if (status === 'completed') {
                cssClass = 'slds-badge slds-theme_success';
            }
            else if (status === 'on hold') {
                cssClass = 'slds-badge slds-theme_warning';
            }
            else if (status === 'cancelled') {
                cssClass = 'slds-badge slds-theme_error';
            }
            else if (status === 'active') {
                cssClass = 'slds-badge slds-theme_info';
            }


            // Return a new object containing the original data plus the new class
            return {
                ...project,
                statusClass: cssClass
            };
        });

    }

    handleClick(event) {
        console.log('target', event.target.value);
        this[NavigationMixin.Navigate]({
            type: "standard__recordPage",
            attributes: {
                actionName: "edit",
                recordId: event.target.value,
                objectApiName: "Project__c"
            }
        });

       
    }

    handleRefresh() {
    refreshApex(this.wiredAccountsResult);
}

handleTask(event){
     console.log('Project Id', event.target.value);
this[NavigationMixin.Navigate]({
    type: "standard__navItemPage",
    attributes: {
        apiName: "taskDashboard"
    },
    state:{
       c__projectId: event.target.value
    }
});
}
}