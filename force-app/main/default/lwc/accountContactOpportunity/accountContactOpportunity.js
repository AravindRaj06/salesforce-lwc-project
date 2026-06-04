import { LightningElement } from 'lwc';
import createAccountContactOpportunity from '@salesforce/apex/AccountContactOpportunity.createAccountContactOpportunity';

export default class AccountContactOpportunity extends LightningElement {

    formData = {
        shared: {
            email: '',
            phone: ''
        },
        account: {
            name: '',
            industry: '',
            rating: ''
        },
        contact: {
            firstName: '',
            lastName: ''
        },
        opportunity: {
            name: '',
            stage: '',
            amount: null
        }
    };

    handleAccountChange(event) {
        this.formData = {
            ...this.formData,
            account: {
                ...this.formData.account,
                [event.target.name]: event.target.value
            }
        }
        // console.log('event name ', event.target.name);
        // console.log('event value ', event.target.value);
        // console.log('Account Chane' ,JSON.stringify(this.formData))
    }

    handleChange(event) {
       this.formData = {
            ...this.formData,
            shared: {
                ...this.formData.shared,
                [event.target.name]: event.target.value
            }
        }
    }

    handleContactNameChange(event) {
        //console.log(JSON.stringify(event.detail))
        this.formData = {
            ...this.formData,
            contact: {
                ...this.formData.contact,
                [event.detail.name]: event.detail.value
            }
        }
        console.log('From Parent', JSON.stringify(this.formData))

    }

    handleContactEmailChange(event) {
        this.formData = {
            ...this.formData,
            shared: {
                ...this.formData.shared,
                [event.detail.name]: event.detail.value
            }
        }
        console.log('From child', JSON.stringify(this.formData))
    }
    createAccount() {
        createAccountContactOpportunity({ formDataJson: JSON.stringify(this.formData) })
            .then(result => {
                console.log('result', result);
            })
    }
}