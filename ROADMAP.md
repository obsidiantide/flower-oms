# Roadmap

Backlog grouped by domain. Mark items `- [x]` when done.

## A. Core features
- [ ] Order search and status filters on the orders list
- [x] Low-stock warning badge on the flowers page
- [ ] Sales export by date range (API supports `startDate`/`endDate`; UI picker pending)
- [x] Escape CSV cells in the orders export (`src/lib/csv.ts`)

## B. Test coverage
- [x] Vitest setup and tests for order status permission rules
- [x] Extract zod schemas from API routes into `src/lib/schemas.ts` and test them
- [x] Tests for the florist usage/ready payload schemas

## C. Architecture and refactoring
- [x] Extract role-based status rules into `src/lib/orderStatus.ts`
- [x] Replace `(session.user as any)` casts with typed NextAuth session augmentation
- [x] Share the role check between `orders` and `customers` routes (`src/lib/roles.ts`)
- [x] Extract orders list filter into `src/lib/orderFilters.ts` with tests

## D. Performance and polish
- [x] Lazy-load the image upload component
- [x] Paginate the orders list
- [ ] Dark theme pass for admin pages
