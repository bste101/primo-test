# Primo Test

TypeScript project for merging three sorted number collections into one sorted collection.

## Function

The project exposes a `merge` function from `src/index.ts`.

Input rules:

- `collection_1`: sorted from min to max
- `collection_2`: sorted from max to min
- `collection_3`: sorted from min to max

Output:

- One sorted array from min to max

## Project Structure

```text
.
+-- src/
|   +-- index.ts
|   +-- index.test.ts
+-- jest.config.js
+-- package.json
+-- package-lock.json
+-- tsconfig.json


## Requirements

- Node.js 24
- npm 11

## Setup Dependencies

```bash
npm ci
```

## Build

```bash
npm run build
```

## Execute Code

```bash
node dist/index.js
```

## Development

```bash
npm run dev
```