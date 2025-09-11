
Github Url: https://github.com/jayson-valentino/msit-225-wsf-blog

Demo Url: https://kaleidoscopic-baklava-7a0a96.netlify.app/

## Framework: Vite + React + TS 
React-Bootstrap Components:  
- Layout: Container, Row, Column 
- Navigation: Navbar, Nav 
- Content/UI: Card, Badge, ListGroup 
- Form: Form, Button, Alert  

Created Blog page:

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/full-web.png)

## Axe Developer Tool Test Result 
My test results showed minimal issues even without implementing WCAG practices on my web page. This might be because the page contains very limited content. Additionally, many accessibility improvements require manual or interactive testing, which automated tools like Axe DevTools may not fully capture. However the only issue that i have is the <h 5 class="mb-3">About this blog</h 5>". Because using <h5> without preceding headings like <h1> to <h4> can break the semantic structure of the page. Screen readers and SEO tools rely on proper heading hierarchy to understand content flow.

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/blog-test.png)

Changing heading from h5 to h1 solve the problem "<h 1 class="mb-3">About this blog</h 1>"

![web](https://kaleidoscopic-baklava-7a0a96.netlify.app/assets/images/axe-problem-fix.png)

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