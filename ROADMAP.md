# Roadmap

Backlog grouped by domain. Mark items `- [x]` when done.

## A. Core features
- [x] Order search and status filters on the orders list
- [x] Low-stock warning badge on the flowers page
- [x] Sales export by date range (CSV link on the sales report uses the selected range)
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
- [x] Parse and clamp `page`/`limit` query params in the customers API (`src/lib/pagination.ts`)

## D. Performance and polish
- [x] Lazy-load the image upload component
- [x] Paginate the orders list
- [x] Paginate the flowers list API (`page`/`limit`, capped)
- [x] Share report date range parsing between sales and performance reports (`src/lib/reportRange.ts`)
- [x] Extract sales summary aggregation (`src/lib/salesSummary.ts`)
- [ ] Dark theme pass for admin pages
