public with sharing class retrieveRelatedContactFromAccount {
    @AuraEnabled
    public static List<Contact> retrieveRelatedContactFromTheAccount(Id accountId) {
        try {
            return [Select Id,Name,Phone FROM Contact  WHERE AccountId =: accountId  WITH SECURITY_ENFORCED LIMIT 5];
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }


    @AuraEnabled(cacheable=true)
    public static  List<Opportunity> relatedOppFromTheAccount(Id accountId,String field, String sortOrder){

        String query = 'SELECT Id, Name,Amount FROM Opportunity WHERE AccountId = \''
               + String.escapeSingleQuotes(accountId) + '\'';

        if(field != null && sortOrder !=null){
            query += ' ORDER BY '+field+' '+sortOrder;
        }
       return Database.query(query);

        
    }
    
}