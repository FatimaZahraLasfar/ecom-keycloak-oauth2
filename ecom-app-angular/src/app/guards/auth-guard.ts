
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  RouterStateSnapshot,
  UrlTree,
  Router
} from '@angular/router';

import { inject } from '@angular/core';
import { AuthGuardData, createAuthGuard } from 'keycloak-angular';

const isAccessAllowed = async (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot,
  authData: AuthGuardData
): Promise<boolean | UrlTree> => {

  const { authenticated, grantedRoles, keycloak } = authData;

  // 1. If not authenticated, redirect to Keycloak login
  if (!authenticated) {
    await keycloak.login({
      redirectUri: window.location.origin
    });
    return false;
  }

  // 2. Get the required role
  const requiredRole = route.data['role'];

  if (!requiredRole) {
    return true;
  }

  // 3. Check realm roles and client roles
  const hasRequiredRole =
    grantedRoles.realmRoles.includes(requiredRole) ||
    Object.values(grantedRoles.resourceRoles).some(
      roles => roles.includes(requiredRole)
    );

  // 4. Allow access if the user has the required role
  if (hasRequiredRole) {
    return true;
  }

  // 5. Authenticated but unauthorized
  return inject(Router).parseUrl('/forbidden');
};

export const canActivateAuthRole =
  createAuthGuard<CanActivateFn>(isAccessAllowed);
