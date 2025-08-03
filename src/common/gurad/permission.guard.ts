// import {
//   Injectable,
//   CanActivate,
//   ExecutionContext,
//   ForbiddenException,
// } from '@nestjs/common';
// import { Reflector } from '@nestjs/core';
// import { ALL_PERMISSIONS } from 'src/utils/permissions/permissions';
// import { Permision_Key } from '../decorator/permissions.decorator';

// @Injectable()
// export class PermissionsGuard implements CanActivate {
//   constructor(private reflector: Reflector) {}
//   canActivate(context: ExecutionContext): boolean {
//     const requiredPermissions = this.reflector.getAllAndOverride<
//       ALL_PERMISSIONS[]
//     >(Permision_Key, [context.getHandler(), context.getClass()]);

//     if (!requiredPermissions) {
//       return true;
//     }
//     const { user } = context.switchToHttp().getRequest();
//     const hasAllPermissions = requiredPermissions.some((permission) =>
//       user.permisions?.includes(permission),
//     );

//     if (!hasAllPermissions) {
//       throw new ForbiddenException(
//         'User does not have the required permissions.',
//       );
//     } else {
//       return true;
//     }
//   }
// }
