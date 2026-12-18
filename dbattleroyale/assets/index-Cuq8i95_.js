(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const x=document.querySelector("#app");if(!x)throw new Error("App root was not found");const W=["Button","Minnie","Midge","Max Planck","Dottie","Speck","Tinks","Pixie"],b={You:"#35d5ff",Button:"#ff7a36",Minnie:"#ff55a5",Midge:"#b8e63e","Max Planck":"#b18aff",Dottie:"#ffd43b",Speck:"#35dfc1",Tinks:"#6193ff",Pixie:"#ff6262"};let m="welcome",u=[],F,f=[],L,l=[],p,v,w,k=0;const g=new Set,$=3,A=1e4,E=300,S=480,X=1400,D=1/120,z=1.15,O=7;function C(e){(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(e.preventDefault(),g.add(e.key))}function q(e){g.delete(e.key)}function M(){window.clearTimeout(F),f.forEach(e=>window.clearTimeout(e)),f=[],v!==void 0&&(window.cancelAnimationFrame(v),v=void 0),window.removeEventListener("keydown",C),window.removeEventListener("keyup",q),window.removeEventListener("blur",P),g.clear(),w=void 0,k=0,m==="welcome"?J():m==="opponents"?N():m==="countdown"?Z():ee()}function J(){var e;x.innerHTML=`
    <main class="screen welcome-screen">
      <div class="welcome-card">
        <h1>D Battle Royale</h1>
        <button class="primary-button" id="enter-button" type="button">Enter</button>
      </div>
    </main>
  `,(e=document.querySelector("#enter-button"))==null||e.addEventListener("click",()=>{u=[],m="opponents",M()})}function N(){var e;if(x.innerHTML=`
    <main class="screen opponents-screen">
      <section class="opponents-panel" aria-live="polite">
        <p class="waiting-message" id="waiting-message">
          ${u.length===3?"Competition is Ready to Begin":"Waiting for Opponents to Enter..."}
        </p>
        <h2 class="arena-heading">
          <span class="arena-title">D Battle Royale</span>
          <span class="arena-subtitle">Competitors in the Arena</span>
        </h2>
        <ol class="arena-list">
          ${K("You")}
          ${[0,1,2].map(t=>K(u[t],u[t]===L)).join("")}
        </ol>
        <section class="known-competitors" aria-label="Known competitors">
          <h3>Known Competitors</h3>
          <ul>${W.map(t=>`
            <li style="--player-color: ${b[t]}">${t}</li>
          `).join("")}</ul>
        </section>
        <div class="start-button-slot">
          ${u.length===3?'<button class="primary-button" id="start-button" type="button">Start the Competition</button>':""}
        </div>
      </section>
    </main>
  `,L=void 0,(e=document.querySelector("#start-button"))==null||e.addEventListener("click",()=>{m="countdown",M()}),u.length<3){const t=1e3+Math.floor(Math.random()*2001);F=window.setTimeout(Q,t)}}function K(e,t=!1){return e?`<li class="arena-slot${t?" new-opponent":""}" style="--player-color: ${b[e]}"><span>${e}</span></li>`:'<li class="arena-slot empty-slot" aria-label="Open competitor slot"><span>?</span></li>'}function Q(){if(m!=="opponents"||u.length>=3)return;const e=W.filter(a=>!u.includes(a)),t=e[Math.floor(Math.random()*e.length)];u=[...u,t],L=t,N()}function Z(){x.innerHTML=`
    <main class="screen game-start-screen" id="game-start">
      <p class="starting-message">Competition Starting...</p>
      <div class="game-start-content">
        <div class="countdown" id="countdown" aria-live="assertive"></div>
        <div class="game-title" id="game-title">
          <span>D</span>
          <span class="game-title-subtitle">Battle Royale</span>
        </div>
      </div>
      <div class="versus-roster" aria-label="Players in the arena">
        ${["You",...u].map((t,a)=>`
          ${a>0?'<span class="versus-separator">vs</span>':""}
          <span class="versus-player" style="--player-color: ${b[t]}">${t}</span>
        `).join("")}
      </div>
    </main>
  `;const e=document.querySelector("#countdown");f.push(window.setTimeout(()=>{e.textContent="3"},3e3)),f.push(window.setTimeout(()=>{e.textContent="2"},4500)),f.push(window.setTimeout(()=>{e.textContent="1"},6e3)),f.push(window.setTimeout(()=>{var t;e.textContent="",(t=document.querySelector("#game-start"))==null||t.classList.add("fade-to-black")},7500)),f.push(window.setTimeout(()=>{l=_(),m="game",M()},9e3))}function _(){const e=["You",...u],t=document.documentElement.clientWidth;return e.map((a,i)=>({name:a,x:(t-$)*((i+1)/(e.length+1)),velocity:0,strength:A,aiDirection:0,nextAiChange:0,bounceDirection:0,bounceTimeRemaining:0}))}function ee(){var t;x.innerHTML=`
    <main class="screen game-screen">
      <header class="game-header">
        <h1>D Battle Royale</h1>
        <h2 class="arena-label">Arena</h2>
      </header>
      <div class="game-track" id="game-track" role="img" aria-label="Battle arena track"></div>
      <section class="scoreboard" aria-label="Player scoreboard">
        <h2>Scoreboard</h2>
        <ol class="scoreboard-list">
          ${l.map((a,i)=>`
            <li class="score-row" style="--player-color: ${b[a.name]}">
              <div class="score-player">
                <span class="score-swatch" aria-hidden="true"></span>
                <span>${a.name}</span>
              </div>
              <div class="score-status">
                <span class="score-label" id="player-status-${i}">Strength</span>
                <strong id="player-strength-${i}">${A.toLocaleString()}</strong>
              </div>
              <div class="strength-meter" aria-hidden="true">
                <span id="player-meter-${i}"></span>
              </div>
            </li>
          `).join("")}
        </ol>
      </section>
      <p class="game-help">Use the left and right arrow keys to accelerate in those respective velocities. Collide with opponents!</p>
      <section class="game-status" id="game-status" aria-live="assertive" hidden>
        <div class="game-status-card">
          <h2 id="game-status-heading"></h2>
          <p id="game-status-message" hidden></p>
          <button class="primary-button" id="restart-button" type="button">Restart</button>
        </div>
      </section>
    </main>
  `;const e=document.querySelector("#game-track");if(!e)throw new Error("Game track was not found");l.forEach((a,i)=>{const o=document.createElement("span");o.id=`player-marker-${i}`,o.className="player-marker",o.style.setProperty("--player-color",b[a.name]),o.setAttribute("aria-label",a.name),e.append(o)}),window.addEventListener("keydown",C),window.addEventListener("keyup",q),window.addEventListener("blur",P),(t=document.querySelector("#restart-button"))==null||t.addEventListener("click",()=>{u=[],l=[],p=void 0,L=void 0,m="welcome",M()}),v=window.requestAnimationFrame(Y)}function te(){if(!p)throw new Error("Game result was not set");const e=document.querySelector("#game-status"),t=document.querySelector("#game-status-heading"),a=document.querySelector("#game-status-message");if(!e||!t||!a)throw new Error("Game status elements were not found");t.textContent=p==="win"?"You are the champion of D Battle Royale!":"You have been defeated!",p==="win"&&(a.textContent="Some day there may be a DD Battle Royale for you to compete in, if you can even comprehend such a thing.",a.hidden=!1),e.hidden=!1,window.removeEventListener("keydown",C),window.removeEventListener("keyup",q),window.removeEventListener("blur",P),g.clear()}function P(){g.clear()}function Y(e){if(p)return;w===void 0&&(w=e);const t=Math.min((e-w)/1e3,.05);for(w=e,k+=t;k>=D;)if(ne(D,e/1e3),k-=D,m!=="game"||p)return;m!=="game"||p||(j(),v=window.requestAnimationFrame(Y))}function ne(e,t){var r;const a=l[0],i=Number(g.has("ArrowRight"))-Number(g.has("ArrowLeft"));for(const[s,n]of l.entries()){if(n.strength<=0)continue;let h=0;if(s===0)h=Math.max(-E,Math.min(E,i*E));else{if(t>=n.nextAiChange){const c=l.filter((d,y)=>y!==s&&d.strength>0).sort((d,y)=>Math.abs(d.x-n.x)-Math.abs(y.x-n.x))[0];n.aiDirection=c?Math.sign(c.x-n.x):Math.random()<.5?-1:1,n.aiDirection===0&&(n.aiDirection=Math.random()<.5?-1:1),n.nextAiChange=t+.6+Math.random()*.8}h=n.aiDirection*240}n.bounceTimeRemaining>0&&(h+=n.bounceDirection*X,n.bounceTimeRemaining=Math.max(0,n.bounceTimeRemaining-e)),n.velocity=Math.max(-S,Math.min(S,n.velocity+h*e)),n.velocity*=Math.exp(-.55*e),n.x+=n.velocity*e}const o=((r=document.querySelector("#game-track"))==null?void 0:r.clientWidth)??window.innerWidth;for(const s of l){const n=Math.max(0,o-$);(s.x<0||s.x>n)&&(s.x=Math.max(0,Math.min(n,s.x)),s.velocity*=-.55)}for(let s=0;s<l.length;s+=1){const n=l[s];if(!(n.strength<=0))for(let h=s+1;h<l.length;h+=1){const c=l[h];if(c.strength<=0)continue;const d=c.x>=n.x?1:-1,y=Math.abs(c.x-n.x);if(y>=$)continue;const R=$-y;n.x-=R/2*d,c.x+=R/2*d;const T=(n.velocity-c.velocity)*d;if(T<=5)continue;const H=n.velocity,I=c.velocity,G=(1+z)*T/2;n.velocity-=G*d,c.velocity+=G*d,n.bounceDirection=-d,c.bounceDirection=d,n.bounceTimeRemaining=.18,c.bounceTimeRemaining=.18;const B=T*.08,U=B+Math.max(0,-I*d)*.45,V=B+Math.max(0,H*d)*.45;n.strength=Math.max(0,n.strength-U*O),c.strength=Math.max(0,c.strength-V*O)}}a.velocity=Math.max(-S,Math.min(S,a.velocity)),a.strength<=0?p="lose":l.slice(1).every(s=>s.strength<=0)&&(p="win"),p&&(j(),te())}function j(){l.forEach((e,t)=>{const a=document.querySelector(`#player-marker-${t}`),i=document.querySelector(`#player-strength-${t}`),o=document.querySelector(`#player-status-${t}`),r=document.querySelector(`#player-meter-${t}`);!a||!i||!o||!r||(a.style.left=`${e.x}px`,a.hidden=e.strength<=0,i.textContent=Math.ceil(e.strength).toLocaleString(),o.textContent=e.strength>0?"Strength":"Knocked out",r.style.width=`${e.strength/A*100}%`)})}M();
