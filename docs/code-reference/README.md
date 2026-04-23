<!-- generated: index - -->
# Code Reference

Reference notes for the source files in this repository, one page per file: exports, functions, classes, endpoints and dependencies, read straight from the code.

**77 of 77 source files documented.**

## `./`

- [`.eslintrc.js`](.eslintrc.js.md) — Module.

## [`src/`](src/README.md)

- [`app.controller.ts`](src/app.controller.ts.md) — NestJS controller `AppController` exposing 1 endpoint under `/`.
- [`app.module.ts`](src/app.module.ts.md) — NestJS module `AppModule`.
- [`app.service.ts`](src/app.service.ts.md) — Service `AppService`.
- [`env-paths.ts`](src/env-paths.ts.md) — cooler-be/ — resolves correctly when running compiled output from `dist/`.
- [`load-env.ts`](src/load-env.ts.md) — Load `.env` then `.env.<NODE_ENV>` from the package root (not cwd).
- [`main.ts`](src/main.ts.md) — Module with 1 function.
- [`swagger-setup.ts`](src/swagger-setup.ts.md) — Module `setupSwagger`.
- [`app.controller.spec.ts`](src/app.controller.spec.ts.md) — Test suite with 1 test case.

## [`src/common/constants/`](src/common/constants/README.md)

- [`enums.ts`](src/common/constants/enums.ts.md) — Type definitions `Role`.
- [`env.ts`](src/common/constants/env.ts.md) — Module `APP_NAME`, `port` and others.
- [`http-responses.types.ts`](src/common/constants/http-responses.types.ts.md) — Module `enum`.

## [`src/common/decorators/`](src/common/decorators/README.md)

- [`error.decorator.ts`](src/common/decorators/error.decorator.ts.md) — Decorators `ApiErrorDecorator`.
- [`roles.decorator.ts`](src/common/decorators/roles.decorator.ts.md) — Decorators `ROLES_KEY`, `Roles`.
- [`swagger.decorator.ts`](src/common/decorators/swagger.decorator.ts.md) — like to @ApiSecurity('auth')

## [`src/common/dto/`](src/common/dto/README.md)

- [`error.dto.ts`](src/common/dto/error.dto.ts.md) — DTO definitions `ErrorDTO`.

## [`src/common/enums/`](src/common/enums/README.md)

- [`roles.enum.ts`](src/common/enums/roles.enum.ts.md) — Type definitions `Role`.

## [`src/common/filters/`](src/common/filters/README.md)

- [`http-exception.filter.ts`](src/common/filters/http-exception.filter.ts.md) — Exception filter `AllExceptionsFilter`.

## [`src/common/guards/`](src/common/guards/README.md)

- [`jwt-auth.guard.ts`](src/common/guards/jwt-auth.guard.ts.md) — Guard `JwtAuthGuard`.

## [`src/common/interceptors/`](src/common/interceptors/README.md)

- [`logging.interceptor.ts`](src/common/interceptors/logging.interceptor.ts.md) — Interceptor `LoggingInterceptor`.
- [`response.interceptor.ts`](src/common/interceptors/response.interceptor.ts.md) — Interceptor `ResponseInterceptor`.

## [`src/config/`](src/config/README.md)

- [`databaseConfig.ts`](src/config/databaseConfig.ts.md) — Configuration `connectionSource`.

## [`src/entities/`](src/entities/README.md)

- [`base.entity.ts`](src/entities/base.entity.ts.md) — Database entity `Model`.
- [`user.entity.ts`](src/entities/user.entity.ts.md) — Database entity `User`.

## [`src/modules/admin/`](src/modules/admin/README.md)

- [`admin.controller.ts`](src/modules/admin/admin.controller.ts.md) — NestJS controller `AdminController` exposing 5 endpoints under `/admin`.
- [`admin.module.ts`](src/modules/admin/admin.module.ts.md) — NestJS module `AdminModule`.
- [`admin.service.ts`](src/modules/admin/admin.service.ts.md) — Service `AdminService`.

## [`src/modules/admin/dto/`](src/modules/admin/dto/README.md)

- [`login-admin.dto.ts`](src/modules/admin/dto/login-admin.dto.ts.md) — DTO definitions `LoginAdminDto`.
- [`request-admin-password-reset.dto.ts`](src/modules/admin/dto/request-admin-password-reset.dto.ts.md) — DTO definitions `RequestAdminPasswordResetDto`.
- [`reset-admin-password.dto.ts`](src/modules/admin/dto/reset-admin-password.dto.ts.md) — DTO definitions `ResetAdminPasswordDto`.
- [`update-credentials.dto.ts`](src/modules/admin/dto/update-credentials.dto.ts.md) — DTO definitions `UpdateCredentialsDto`.

## [`src/modules/admin/entities/`](src/modules/admin/entities/README.md)

- [`admin.entity.ts`](src/modules/admin/entities/admin.entity.ts.md) — Database entity `Admin`.

## [`src/modules/auth/`](src/modules/auth/README.md)

- [`auth.controller.ts`](src/modules/auth/auth.controller.ts.md) — NestJS controller `AuthController` exposing 2 endpoints under `/auth`.
- [`auth.module.ts`](src/modules/auth/auth.module.ts.md) — NestJS module `AuthModule`.
- [`auth.service.ts`](src/modules/auth/auth.service.ts.md) — Service `AuthService`.
- [`auth.controller.spec.ts`](src/modules/auth/auth.controller.spec.ts.md) — Test suite with 1 test case.
- [`auth.service.spec.ts`](src/modules/auth/auth.service.spec.ts.md) — Test suite with 1 test case.

## [`src/modules/auth/dto/`](src/modules/auth/dto/README.md)

- [`auth.dto.ts`](src/modules/auth/dto/auth.dto.ts.md) — DTO definitions `AuthDto`.
- [`otp-code.dto.ts`](src/modules/auth/dto/otp-code.dto.ts.md) — DTO definitions `OtpCodeDto`.
- [`registration.dto.ts`](src/modules/auth/dto/registration.dto.ts.md) — DTO definitions `RegisterUserDto`.
- [`set-new-password.dto.ts`](src/modules/auth/dto/set-new-password.dto.ts.md) — DTO definitions `setNewPasswordDto`.
- [`update-auth.dto.ts`](src/modules/auth/dto/update-auth.dto.ts.md) — DTO definitions `UpdateAuthDto`.
- [`verify-otp.dto.ts`](src/modules/auth/dto/verify-otp.dto.ts.md) — DTO definitions `verifyOtpCodeDto`.

## [`src/modules/auth/guards/`](src/modules/auth/guards/README.md)

- [`local-auth.guard.ts`](src/modules/auth/guards/local-auth.guard.ts.md) — Guard `JwtAuthGuard`.

## [`src/modules/auth/interface/`](src/modules/auth/interface/README.md)

- [`Jwt.interface.ts`](src/modules/auth/interface/Jwt.interface.ts.md) — Type definitions `JwtPayload`.

## [`src/modules/auth/strategy/`](src/modules/auth/strategy/README.md)

- [`jwt.strategy.ts`](src/modules/auth/strategy/jwt.strategy.ts.md) — Auth strategy `JwtStrategy`.

## [`src/modules/items/`](src/modules/items/README.md)

- [`category.controller.ts`](src/modules/items/category.controller.ts.md) — NestJS controller `CategoryController` exposing 5 endpoints under `/categories`.
- [`category.service.ts`](src/modules/items/category.service.ts.md) — Service `CategoryService`.
- [`items.controller.ts`](src/modules/items/items.controller.ts.md) — NestJS controller `ItemsController` exposing 6 endpoints under `/items`.
- [`items.module.ts`](src/modules/items/items.module.ts.md) — NestJS module `ItemsModule`.
- [`items.service.ts`](src/modules/items/items.service.ts.md) — Service `ItemsService`.

## [`src/modules/items/dto/`](src/modules/items/dto/README.md)

- [`create-item.dto.ts`](src/modules/items/dto/create-item.dto.ts.md) — DTO definitions `CreateItemDto`.
- [`update-item.dto.ts`](src/modules/items/dto/update-item.dto.ts.md) — DTO definitions `UpdateItemDto`.

## [`src/modules/items/entities/`](src/modules/items/entities/README.md)

- [`category.entity.ts`](src/modules/items/entities/category.entity.ts.md) — Database entity `Category`.
- [`item.entity.ts`](src/modules/items/entities/item.entity.ts.md) — Database entity `ColumnNumericTransformer`, `Item`.

## [`src/modules/mail/`](src/modules/mail/README.md)

- [`mail.module.ts`](src/modules/mail/mail.module.ts.md) — NestJS module `MailModule`.
- [`mail.service.ts`](src/modules/mail/mail.service.ts.md) — Service `MailService`.

## [`src/modules/newsletter/`](src/modules/newsletter/README.md)

- [`newsletter.controller.ts`](src/modules/newsletter/newsletter.controller.ts.md) — NestJS controller `NewsletterController` exposing 1 endpoint under `/newsletter`.
- [`newsletter.module.ts`](src/modules/newsletter/newsletter.module.ts.md) — NestJS module `NewsletterModule`.
- [`newsletter.service.ts`](src/modules/newsletter/newsletter.service.ts.md) — Service `NewsletterService`.

## [`src/modules/newsletter/dto/`](src/modules/newsletter/dto/README.md)

- [`subscribe-newsletter.dto.ts`](src/modules/newsletter/dto/subscribe-newsletter.dto.ts.md) — DTO definitions `SubscribeNewsletterDto`.

## [`src/modules/newsletter/entities/`](src/modules/newsletter/entities/README.md)

- [`newsletter-subscriber.entity.ts`](src/modules/newsletter/entities/newsletter-subscriber.entity.ts.md) — Database entity `NewsletterSubscriber`.

## [`src/modules/orders/`](src/modules/orders/README.md)

- [`orders.controller.ts`](src/modules/orders/orders.controller.ts.md) — NestJS controller `OrdersController` exposing 3 endpoints under `/orders`.
- [`orders.module.ts`](src/modules/orders/orders.module.ts.md) — NestJS module `OrdersModule`.
- [`orders.service.ts`](src/modules/orders/orders.service.ts.md) — Service `OrdersService`.
- [`whatsapp.service.ts`](src/modules/orders/whatsapp.service.ts.md) — Service `WhatsappService`.

## [`src/modules/orders/dto/`](src/modules/orders/dto/README.md)

- [`create-order.dto.ts`](src/modules/orders/dto/create-order.dto.ts.md) — DTO definitions `OrderItemDto`, `CreateOrderDto`.

## [`src/modules/orders/entities/`](src/modules/orders/entities/README.md)

- [`order.entity.ts`](src/modules/orders/entities/order.entity.ts.md) — Database entity `Order`.

## [`src/modules/user/`](src/modules/user/README.md)

- [`user.controller.ts`](src/modules/user/user.controller.ts.md) — NestJS controller `UserController` exposing 1 endpoint under `/user`.
- [`user.module.ts`](src/modules/user/user.module.ts.md) — NestJS module `UserModule`.
- [`user.service.ts`](src/modules/user/user.service.ts.md) — Service `UserService`.

## [`src/shared/`](src/shared/README.md)

- [`shared.module.ts`](src/shared/shared.module.ts.md) — NestJS module `SharedModule`.

## [`src/shared/logger/`](src/shared/logger/README.md)

- [`logger.module.ts`](src/shared/logger/logger.module.ts.md) — NestJS module `LoggerModule`.
- [`logger.service.ts`](src/shared/logger/logger.service.ts.md) — Service `LoggerService`.

## [`src/shared/s3/`](src/shared/s3/README.md)

- [`s3.service.ts`](src/shared/s3/s3.service.ts.md) — Service `S3Service`.

## [`src/utils/`](src/utils/README.md)

- [`helper.ts`](src/utils/helper.ts.md) — this method encode the password using bcrypt library

## [`test/`](test/README.md)

- [`app.e2e-spec.ts`](test/app.e2e-spec.ts.md) — Test suite with 1 test case.
