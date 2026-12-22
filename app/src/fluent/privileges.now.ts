import { CrossScopePrivilege } from '@servicenow/sdk/core'

// What the app uses outside its own scope. Instances with runtime access "tracking" add these
// on their own; listing them here keeps the app working where access is enforced.
// (PopupRuleAjax also reads the table of each rule, e.g. incident: approve those when asked.)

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
