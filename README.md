# Next.js Error Demo - Process Exit Scenarios

This project demonstrates unhandled errors that cause `process.exit(1)` or Node process crashes in Next.js applications.

## Error Types Demonstrated

### 1. `decodeURIComponent` Errors (Malformed URI)
When `decodeURIComponent()` encounters malformed URI encoding sequences, it throws a `URIError`. If unhandled, this crashes the Node process.

### 2. `DataFetchThrow` Errors (Unhandled Custom Error)
A custom error type that simulates critical data fetch failures. When thrown without proper error handling, it crashes the application.

## Installation

```bash
npm install
```

## Running the Demo

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## Test URLs

### decodeURIComponent Crashes

**Catch-all route with malformed URI:**
```
http://localhost:3000/jp/players/metaverse/launcher%c0%a7%c0%a2%252527%252522/'/%22/rss.xml
```

**Simple malformed path:**
```
http://localhost:3000/test/%c0%a7
```

**API route with malformed query param:**
```
http://localhost:3000/api/unsafe-decode?param=%c0%a7%c0%a2
```

### DataFetchThrow Crashes

**Page route:**
```
http://localhost:3000/data-fetch-error
```

**API route:**
```
http://localhost:3000/api/data-fetch-throw
```

## Expected Behavior

When accessing any of these URLs, the server will crash with an error similar to:

**For decodeURIComponent:**
```
URIError: URI malformed
    at decodeURIComponent (<anonymous>)
    ...
```

**For DataFetchThrow:**
```
Error: Failed to fetch critical data from database
    at fetchData (...)
    ...
```

The development server will exit with status code 1, and you'll need to restart it with `npm run dev`.

## Project Structure

```
error-demo-nextjs/
├── app/
│   ├── [...slug]/
│   │   └── page.tsx          # Catch-all route with unsafe decodeURIComponent
│   ├── data-fetch-error/
│   │   └── page.tsx          # Page that throws DataFetchThrow
│   ├── api/
│   │   ├── unsafe-decode/
│   │   │   └── route.ts      # API route with unsafe decoding
│   │   └── data-fetch-throw/
│   │       └── route.ts      # API route that throws DataFetchThrow
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   └── errors.ts             # Custom error class definition
├── middleware.ts              # Optional middleware with unsafe decoding (commented)
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Enabling Middleware Crash (Optional)

To make the server crash on ANY malformed URI request, uncomment lines in `middleware.ts`:

```typescript
const decodedPath = decodeURIComponent(request.nextUrl.pathname);
console.log('Decoded path:', decodedPath);
```

This will cause the entire application to crash for any malformed request.

## Testing with curl

```bash
# Test decodeURIComponent crash
curl "http://localhost:3000/test/%c0%a7"

# Test DataFetchThrow crash
curl "http://localhost:3000/api/data-fetch-throw"
```

## Why These Errors Cause Process Crashes

1. **Unhandled Exceptions**: When errors are not caught with try-catch blocks, they bubble up to the Node.js runtime
2. **Synchronous Code**: Errors in synchronous code or async functions without error boundaries crash the process
3. **No Global Error Handler**: Without a global uncaughtException handler, Node exits with status 1

## How to Fix (Not Implemented in This Demo)

To prevent these crashes in production:

1. **Wrap decodeURIComponent:**
```typescript
function safeDecodeURIComponent(str: string): string {
  try {
    return decodeURIComponent(str);
  } catch (e) {
    return str; // Return original string if decode fails
  }
}
```

2. **Add try-catch blocks:**
```typescript
try {
  const data = await fetchData();
} catch (error) {
  console.error('Data fetch failed:', error);
  // Handle error gracefully
}
```

3. **Add global error handlers:**
```typescript
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  // Log and gracefully shutdown
});
```

## Notes

- This demo intentionally lacks error handling to demonstrate crash scenarios
- In production, always validate and sanitize user input
- Use error boundaries and try-catch blocks for critical operations
- Consider implementing global error handlers for graceful degradation
