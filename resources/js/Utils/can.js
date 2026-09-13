export function can(userOrPermissions, permission) {
    if (!permission) {
        return true;
    }

    if (!userOrPermissions) {
        return false;
    }

    // Style 1:
    // can(['view offers', 'edit offers'], 'edit offers')
    if (Array.isArray(userOrPermissions)) {
        return userOrPermissions.some((item) => {
            if (typeof item === 'string') {
                return item === permission;
            }

            return item?.name === permission;
        });
    }

    // Style 2:
    // can(user, 'edit offers')
    const permissions = userOrPermissions.permissions ?? [];

    if (!Array.isArray(permissions)) {
        return false;
    }

    return permissions.some((item) => {
        if (typeof item === 'string') {
            return item === permission;
        }

        return item?.name === permission;
    });
}

export function hasRole(user, role) {
    if (!role || !user) {
        return false;
    }

    const roles = user.roles ?? [];

    if (!Array.isArray(roles)) {
        return false;
    }

    return roles.some((item) => {
        if (typeof item === 'string') {
            return item === role;
        }

        return item?.name === role;
    });
}
