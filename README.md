To reproduce:

Add SENTRY_DSN="__SENTRY_DSN__" to .dev.vars file.

Then run:

```typescript
pnpm install
pnpm dev
```

Send GET http://localhost:8787 twice in a row to get error:
`TypeError: The RPC receiver does not implement the method "sayHello".`