/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/log', 'N/query', 'N/record', 'N/runtime'], function(log, query, record, runtime) {

    function getInputData() {
        // Get the anonymous customer ID from the script parameter
        var anonymousCustomerId = runtime.getCurrentScript().getParameter({name: 'custscript_anonymous_customer_id'});
        if(!anonymousCustomerId || anonymousCustomerId == '') {
            log.error({title: 'getInputData Error', details: 'Anonymous Customer ID is not set'});
            return;
        }

        // Create a SQL select for support cases where the company is the anonymous customer
        var sql = `SELECT
            supportCase.id AS id,
            supportCase.email AS email,
            Customer.id AS customer_id
        FROM
            supportCase
        INNER JOIN Customer ON (Customer.email = supportCase.email)
        WHERE supportCase.company = ` + anonymousCustomerId + `
        AND supportCase.email IS NOT NULL`;
        log.debug({title: 'getInputData SQL', details: sql});

        // Execute the SQL query
        var queryResults = query.runSuiteQL({
            query: sql
        }).asMappedResults();

        log.audit({title: 'getInputData Results Count', details: queryResults.length});
        log.debug({title: 'getInputData Results', details: queryResults});

        // Return the query results
        return queryResults;
    }

    function map(context) {
        // Parse the context value
        var value = JSON.parse(context.value);

        // Get the support case ID, customer ID, and email from the context value
        var case_id = value.id;
        var customer_id = value.customer_id
        var email = value.email;

        log.debug('Map stage', 'Processing record | Support Case ID: ' + case_id + ' | Support Case From Email: ' + email + ' | Customer ID: ' + customer_id);
    
        // Update the support case record with the customer ID
        try {
            record.submitFields({
                type: record.Type.SUPPORT_CASE,
                id: case_id,
                values: {
                    company: customer_id
                },
                options: {
                    enableSourcing: false,
                    ignoreMandatoryFields: true
                }
            });
            log.audit('Map stage', 'Updated record | Support Case ID: ' + case_id + ' | Support Case From Email: ' + email + ' | Customer ID: ' + customer_id);
        } catch (e) {
            log.error('Map stage', 'ERROR | Support Case ID: ' + case_id + ' | Support Case From Email: ' + email + ' | Customer ID: ' + customer_id + ' | Error: ' + e.message);
        }
    }

    return {
        getInputData: getInputData,
        map: map,
    };
});