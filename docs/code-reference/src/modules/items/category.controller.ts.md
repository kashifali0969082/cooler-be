<!-- generated: blob d9b9cb25248f9c701a253012e290c2afc1da243b -->
<!-- summary: NestJS controller `CategoryController` exposing 5 endpoints under `/categories`. -->
# `category.controller.ts`

**Path:** [`src/modules/items/category.controller.ts`](../../../../../src/modules/items/category.controller.ts) · **Language:** TypeScript · **Lines:** 39 · **Kind:** NestJS controller

NestJS controller `CategoryController` exposing 5 endpoints under `/categories`.

## HTTP endpoints

| Method | Path | Handler | Description |
|---|---|---|---|
| `POST` | `/categories` | `create` | Create a new category |
| `GET` | `/categories` | `findAll` | Get all categories |
| `GET` | `/categories/:id` | `findOne` | Get category by ID |
| `PATCH` | `/categories/:id` | `update` | Update a category |
| `DELETE` | `/categories/:id` | `remove` | Delete a category |

## Classes

### `CategoryController`

Methods: `create()`, `findAll()`, `findOne()`, `update()`, `remove()`

## Dependencies

**Internal:** [`./category.service`](category.service.ts.md)

**External:** `@nestjs/common`, `@nestjs/swagger`
