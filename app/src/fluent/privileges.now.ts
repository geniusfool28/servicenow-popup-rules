import { CrossScopePrivilege } from '@servicenow/sdk/core'

// What the app uses outside its own scope. Instances with runtime access "tracking" add these
// on their own; listing them here keeps the app working where access is enforced.
// (PopupRuleAjax also reads the table of each rule. Incident is listed for the samples; for other
// tables ServiceNow adds the privilege on first use, or asks you to approve it.)

CrossScopePrivilege({
    $id: Now.ID['priv-writer'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'SPPopupRuleWriter',
    targetScope: 'global',
    targetType: 'sys_script_include',
})

CrossScopePrivilege({
    $id: Now.ID['priv-gr-setworkflow'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.setWorkflow',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-read-client-script'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_script_client',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-read-catalog-script'],
    status: 'allowed',
    operation: 'read',
    targetName: 'catalog_script_client',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// To check scripts for typing mistakes (PopupRuleGenerator.isValidScript)
CrossScopePrivilege({
    $id: Now.ID['priv-read-script-include'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_script_include',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-read-dictionary'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sys_dictionary',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-read-variable'],
    status: 'allowed',
    operation: 'read',
    targetName: 'item_option_new',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-gr-insert'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.insert',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-gr-update'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.update',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-gr-deleterecord'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.deleteRecord',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-gr-setvalue'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.setValue',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-gr-newrecord'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.newRecord',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-read-cat-item'],
    status: 'allowed',
    operation: 'read',
    targetName: 'sc_cat_item',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-read-incident'],
    status: 'allowed',
    operation: 'read',
    targetName: 'incident',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['priv-element'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScopedGlideElement',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-eval-put'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableGlideEvaluator.putVariable',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-eval-run'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'ScriptableGlideEvaluator.evaluateScript',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-api-roles'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'Glide API: user roles and groups',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['priv-api-tables'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'Glide API: table metadata',
    targetScope: 'global',
    targetType: 'scriptable',
})

// To check who may open the catalog item of a rule (PopupRuleAjax)
CrossScopePrivilege({
    $id: Now.ID['priv-catitem-canview'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'CatalogItemJS.canView',
    targetScope: 'global',
    targetType: 'scriptable',
})
