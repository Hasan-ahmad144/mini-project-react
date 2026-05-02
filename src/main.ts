// 











import './Styles.css'
import typescriptLogo from './assets/typescript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupCounter } from './counter'

const app = document.querySelector<HTMLDivElement>('#app')!

app.innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${typescriptLogo}" class="framework" />
    <img src="${viteLogo}" class="vite" />
  </div>

  <div>
    <h1>Get started</h1>
    <p>Edit <code>src/main.ts</code></p>
  </div>

  <button id="counter" class="counter"></button>
</section>
`

setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)











// import "./Styles.css";

// const app = document.querySelector<HTMLDivElement>("#app")!;

// app.innerHTML = `
//   <div style="text-align:center; padding:40px;">
//     <h1>Documentation</h1>
//     <p>This is a simple Vite + TypeScript app.</p>

//     <button id="btn">Click Me</button>
//   </div>
// `;

// const button = document.querySelector<HTMLButtonElement>("#btn")!;

// button.addEventListener("click", () => {
//   alert("Button clicked!");
// });