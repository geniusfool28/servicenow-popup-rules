import { Role } from '@servicenow/sdk/core'

// Can create and edit Popup Rules. Admins have it automatically.
export const spp_admin = Role({
    name: 'x_2363005_spp.admin',
    description: 'Create and edit SPPopup Rules (pop-ups configured from a form)',
})
