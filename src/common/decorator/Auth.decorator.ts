import { applyDecorators, UseGuards } from "@nestjs/common"
import { Roles } from "./roles.decorator"

import { RolesGuard } from "@common/Guards/roles.guards"
import { AuthGuard } from "@common/Guards/auth.guards"

export const Auth = (roles:string[]) => {
    return applyDecorators(
        Roles(roles),
        UseGuards(AuthGuard, RolesGuard)
    )
}