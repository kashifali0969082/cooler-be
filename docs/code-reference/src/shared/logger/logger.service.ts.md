<!-- generated: blob 3959cf826ab14ae79de471fc1b757c808c557d6c -->
<!-- summary: Service `LoggerService`. -->
# `logger.service.ts`

**Path:** [`src/shared/logger/logger.service.ts`](../../../../../src/shared/logger/logger.service.ts) · **Language:** TypeScript · **Lines:** 118 · **Kind:** Service

Service `LoggerService`.

## Classes

### `LoggerService` — `ConsoleLogger`

Methods: `level()`, `maxFiles()`, `initWinston()`, `verbose()`, `debug()`, `log()`, `warn()`, `error()`

| Field | Type |
|---|---|
| `winstonLogger` | `WinstonLogger` |
| `context` | `string` |
| `options` | `ConsoleLoggerOptions` |
| `configService` | `ConfigService` |

## Types

- `LogLevel` (enum)

## Dependencies

**External:** `@nestjs/common`, `@nestjs/config`, `winston`, `winston-daily-rotate-file`
