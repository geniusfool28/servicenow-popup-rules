import { Acl } from '@servicenow/sdk/core'
import { spp_admin } from './roles.now'

// Only admins and x_2363005_spp.admin may see or change Popup Rules.
// Written out one by one (not through the table's readRoles etc.) because the platform only turns
// those into ACLs during an SDK install, not when the app arrives as an update set.

Acl({
    $id: Now.ID['rule-read'],
    type: 'record',
    table: 'x_2363005_spp_rule',
    operation: 'read',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['rule-create'],
    type: 'record',
    table: 'x_2363005_spp_rule',
    operation: 'create',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['rule-write'],
    type: 'record',
    table: 'x_2363005_spp_rule',
    operation: 'write',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['rule-delete'],
    type: 'record',
    table: 'x_2363005_spp_rule',
    operation: 'delete',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['button-read'],
    type: 'record',
    table: 'x_2363005_spp_button',
    operation: 'read',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['button-create'],
    type: 'record',
    table: 'x_2363005_spp_button',
    operation: 'create',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['button-write'],
    type: 'record',
    table: 'x_2363005_spp_button',
    operation: 'write',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['button-delete'],
    type: 'record',
    table: 'x_2363005_spp_button',
    operation: 'delete',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['field_action-read'],
    type: 'record',
    table: 'x_2363005_spp_field_action',
    operation: 'read',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['field_action-create'],
    type: 'record',
    table: 'x_2363005_spp_field_action',
    operation: 'create',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['field_action-write'],
    type: 'record',
    table: 'x_2363005_spp_field_action',
    operation: 'write',
    roles: [spp_admin],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['field_action-delete'],
    type: 'record',
    table: 'x_2363005_spp_field_action',
    operation: 'delete',
    roles: [spp_admin],
    adminOverrides: true,
})
