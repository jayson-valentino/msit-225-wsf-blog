# Activity 2.1: Create and Submit an Accessible Component Library

Name of Student/s: ​
JAYSON B. VALENTINO

Contact of Student/s: ​​
09171173667 | jaysonvalentino22@gmail.com

Program, Section, Subject: ​ MSIT 255

Sem & School Year:​ ​
1st Sem SY 2025-2026 
 
 
Github Url: https://github.com/jayson-valentino/msit-225-wsf-blog

Demo Url: https://kaleidoscopic-baklava-7a0a96.netlify.app/


## Framework: Vite + React + TS 
React-Bootstrap Components:  
- Layout: Container, Row, Column 
- Navigation: Navbar, Nav 
- Content/UI: Card, Badge, ListGroup 
- Form: Form, Button, Alert  

Blog page:

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/full-web.png)

## Axe Developer Tool Test Result 
My test results showed minimal issues even without implementing WCAG practices on my web page. This might be because the page contains very limited content. Additionally, many accessibility improvements require manual or interactive testing, which automated tools like Axe DevTools may not fully capture. Therefore, it's possible that the changes enhanced real-world accessibility without significantly affecting the automated score.

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/blog-test.png)

## Lighthouse Test Result
npm run dev scores ~87

- React Dev Build: Extra runtime checks, warnings, and debugging paths = more JS to parse/execute → higher TBT/JS execution time.
- Vite HMR client: WebSocket, error overlay, fast-refresh, and hot CSS reloading add requests and work on the main thread.
- Unbundled ESM: In dev, Vite serves many small modules instead of a single optimized bundle → more network chatter and parse cost.
- No production minification/tree-shaking: Code isn’t fully minimized or dead-code-eliminated, so there’s simply more JS.


![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/before-build.png)

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/dev-inspect.png)


npm run preview (after build) hits 100

- Production React (no dev checks/warnings).
- Bundled & minified assets with tree-shaking and code-splitting.
- Fewer requests (hashed files, consolidated chunks).


![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/after-build.png)

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/build-inspect.png)



# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
## License

[MIT](https://choosealicense.com/licenses/mit/)

