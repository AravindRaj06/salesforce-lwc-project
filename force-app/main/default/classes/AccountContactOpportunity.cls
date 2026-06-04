public with sharing class AccountContactOpportunity {

    @AuraEnabled
    public static void createAccountContactOpportunity(String formDataJson) {

        // Deserialize JSON string into Map
        Map<String, Object> formData = (Map<String, Object>) JSON.deserializeUntyped(formDataJson);

        // Extract account and shared data
        Map<String,Object> accountMap = (Map<String,Object>) formData.get('account');
        Map<String,Object> sharedMap = (Map<String,Object>) formData.get('shared');

        // Create Account
        Account acc = new Account(
            Name = (String) accountMap.get('name'),
            Industry = (String) accountMap.get('industry'),
            Rating = (String) accountMap.get('rating'),
            Description = (String) sharedMap.get('email'),
            Phone = (String) sharedMap.get('phone')
        );
        insert acc;
    }
}