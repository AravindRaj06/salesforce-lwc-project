public class UtilityClass {
    public static List<Project__c> getProject(Set<Id> projectId){
        return [SELECT Id,Completed_Tasks__c,Description__c,End_Date__c,Progress__c,
                Project_Manager__c,Project_Name__c,Name,Start_Date__c,Status__c,Total_Task__c FROM Project__c WHERE Id IN :projectId];
    }

    @AuraEnabled(cacheable=true)
    public static List<Project__c> getAllProjects(){
        return [SELECT Id,Completed_Tasks__c,Description__c,End_Date__c,Progress__c,
            Project_Manager__c,Project_Name__c,Name,Start_Date__c,Status__c,Total_Task__c FROM Project__c ORDER BY Project_Name__c];
    }

    @AuraEnabled(cacheable=true)
    public static List<Task__c> getAllTasks(Id projectId){
        return [SELECT Actual_Hours__c,CompletionPercentage__c,Description__c,Due_Date__c,Estimated_Hours__c,Is_Overdue__c,Last_Status_Change__c,Priority__c,Project__c,Status__c,Name,Task_Number__c 
        FROM Task__c WHERE Project__c = :projectId];
    }

}