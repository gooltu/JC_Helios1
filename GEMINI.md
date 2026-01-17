# Project: JewelChat 

## General Instructions
*   When generating new code, follow the existing project structure and coding style.
*   Ensure all new components and functions have JSDoc or TypeScript comments.
*   Prefer functional components and React hooks over class components.
*   Always use TypeScript for new files (`.tsx` or `.ts`).

## React Native Specifics
*   Use `useState` and `useEffect` for local state and side effects.
*   Manage global state using the React Context API or a library like Zustand (avoid Redux unless necessary).
*   For navigation, use [@react-navigation/native](https://reactnavigation.org) stack and tab navigators.
*   For API calls, use `fetch` or a library like `axios`, ensuring logic resides in a dedicated service file (e.g., `src/services/apiService.ts`).

## Coding Style
*   Use 2 spaces for indentation.
*   Always use strict equality (`===` and `!==`).
*   Prefix interface names with `I` (e.g., `IProductProps`).
*   Use `const` for variables that are not reassigned.

## Styling (Example using NativeWind/Tailwind CSS)
*   Do not use traditional `StyleSheet.create` for simple styling.
*   Use [NativeWind](https://www.nativewind.dev) (Tailwind CSS in React Native) utility classes for styling components.
*   If complex styling is required, use a shared stylesheet in `src/styles/main.ts` for consistency.

## Testing Strategy
*   All tests are written using Jest and React Native Testing Library.
*   Test files (`*.test.tsx` or `*.test.ts`) are located in the `__tests__` directory within the component's folder.
*   Ensure all new features include relevant unit and integration tests.
