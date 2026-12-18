(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})(),document.querySelector(`#app`).innerHTML=`
  <main class="game-shell">
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true"></span>
        <div><p>CLASSIC</p><h1>TANK COMMAND</h1></div>
      </div>
      <div class="status"><span class="status-dot"></span><span id="missionStatus">OPERATION ACTIVE</span></div>
    </header>
    <section class="battle-layout">
      <div class="canvas-wrap">
        <canvas id="game" width="800" height="600" aria-label="Tank battlefield"></canvas>
        <div class="crosshair" id="crosshair"></div>
        <div id="startOverlay" class="overlay">
          <p class="eyebrow">SECTOR 04</p><h2>READY FOR COMMAND</h2>
          <button id="startButton" type="button">DEPLOY TANK</button>
        </div>
        <div id="resultOverlay" class="overlay hidden">
          <p class="eyebrow">MISSION REPORT</p><h2 id="resultTitle">SECTOR CLEAR</h2>
          <button id="restartButton" type="button">DEPLOY AGAIN</button>
        </div>
      </div>
      <aside class="panel">
        <section>
          <p class="panel-label">MISSION</p><h2>Destroy all enemy armor</h2>
          <div class="objective-row"><span>Targets</span><strong id="targetCount">3</strong></div>
        </section>
        <section>
          <p class="panel-label">VEHICLE STATUS</p>
          <div class="meter-row"><span>Armor</span><div class="meter"><i id="armorMeter"></i></div></div>
          <div class="meter-row"><span>Ammunition</span><strong id="ammoStatus">READY</strong></div>
        </section>
        <section class="controls">
          <p class="panel-label">CONTROLS</p>
          <div><kbd>W</kbd><kbd>↑</kbd><span>Forward</span></div>
          <div><kbd>S</kbd><kbd>↓</kbd><span>Reverse</span></div>
          <div><kbd>A</kbd><kbd>←</kbd><span>Turn left</span></div>
          <div><kbd>D</kbd><kbd>→</kbd><span>Turn right</span></div>
          <div><kbd>SPACE</kbd><span>Fire</span></div>
          <div><kbd>MOUSE</kbd><span>Aim turret</span></div>
        </section>
      </aside>
    </section>
  </main>
`;var e=document.querySelector(`#game`),t=e.getContext(`2d`),n=document.querySelector(`#startOverlay`),r=document.querySelector(`#resultOverlay`),i=document.querySelector(`#startButton`),a=document.querySelector(`#restartButton`),o=document.querySelector(`#targetCount`),s=document.querySelector(`#armorMeter`),c=document.querySelector(`#ammoStatus`),l=document.querySelector(`#missionStatus`),u=document.querySelector(`#resultTitle`),d=document.querySelector(`#crosshair`),f=new Set,p={x:400,y:300},m=!1,h=0,g=100,_=[],v=[],y,b=[{x:230,y:120,w:80,h:50},{x:520,y:210,w:55,h:130},{x:160,y:430,w:150,h:55},{x:680,y:470,w:70,h:50}];function x(){y={x:235,y:550,angle:-Math.PI/2,turretAngle:-Math.PI/2,alive:!0,speed:0,fireCooldown:0,reverseTime:0,avoidTime:0,turnDirection:1},v=[{x:250,y:190,angle:Math.PI/2,turretAngle:Math.PI/2,alive:!0,speed:0,fireCooldown:1,reverseTime:0,avoidTime:0,turnDirection:1},{x:620,y:150,angle:Math.PI,turretAngle:Math.PI,alive:!0,speed:0,fireCooldown:2,reverseTime:0,avoidTime:0,turnDirection:-1},{x:650,y:390,angle:-Math.PI/2,turretAngle:-Math.PI/2,alive:!0,speed:0,fireCooldown:3,reverseTime:0,avoidTime:0,turnDirection:1}],_=[],g=100,m=!0,r.classList.add(`hidden`),l.textContent=`OPERATION ACTIVE`,k()}i.addEventListener(`click`,()=>{n.classList.add(`hidden`),x()}),a.addEventListener(`click`,x),window.addEventListener(`keydown`,e=>{[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e.code)&&e.preventDefault(),f.add(e.code),e.code===`Space`&&m&&S(y,!1)}),window.addEventListener(`keyup`,e=>f.delete(e.code)),e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect();p.x=(t.clientX-n.left)/n.width*e.width,p.y=(t.clientY-n.top)/n.height*e.height,d.style.left=`${t.offsetX}px`,d.style.top=`${t.offsetY}px`}),e.addEventListener(`mousedown`,e=>{e.button===0&&m&&S(y,!1)});function S(e,t){if(e.fireCooldown>0)return;let n=e.turretAngle;_.push({x:e.x+Math.cos(n)*25,y:e.y+Math.sin(n)*25,vx:Math.cos(n)*360,vy:Math.sin(n)*360,hostile:t,radius:3}),e.fireCooldown=t?1.8:.42,c.textContent=`FIRING`,window.setTimeout(()=>{m&&(c.textContent=`READY`)},350)}function C(e,t,n,r){let i=Math.max(r.x,Math.min(e,r.x+r.w)),a=Math.max(r.y,Math.min(t,r.y+r.h));return(e-i)**2+(t-a)**2<n**2}function w(t,n,r){return t<28||t>e.width-28||n<28||n>e.height-28||b.some(e=>C(t,n,18,e))?!1:![y,...v].some(e=>e!==r&&e.alive&&Math.hypot(t-e.x,n-e.y)<36)}function T(e,t){return Math.atan2(Math.sin(e-t),Math.cos(e-t))}function E(e){y.fireCooldown=Math.max(0,y.fireCooldown-e);let t=f.has(`KeyW`)||f.has(`ArrowUp`),n=f.has(`KeyS`)||f.has(`ArrowDown`),r=f.has(`KeyA`)||f.has(`ArrowLeft`),i=f.has(`KeyD`)||f.has(`ArrowRight`);r&&(y.angle-=1.8*e),i&&(y.angle+=1.8*e);let a=0;t&&(a=1),n&&(a=-.55),y.speed+=(a*150-y.speed)*Math.min(1,e*5);let o=Math.cos(y.angle)*y.speed*e,s=Math.sin(y.angle)*y.speed*e;w(y.x+o,y.y+s,y)?(y.x+=o,y.y+=s):y.speed=0;let c=T(Math.atan2(p.y-y.y,p.x-y.x),y.turretAngle);y.turretAngle+=Math.max(-2.5*e,Math.min(2.5*e,c))}function D(e){for(let t of v){if(!t.alive)continue;t.fireCooldown=Math.max(0,t.fireCooldown-e);let n=y.x-t.x,r=y.y-t.y,i=Math.hypot(n,r);if(t.turretAngle=Math.atan2(r,n),t.reverseTime>0){t.reverseTime=Math.max(0,t.reverseTime-e),t.angle+=t.turnDirection*1.8*e;let n=t.x-Math.cos(t.angle)*48*e,r=t.y-Math.sin(t.angle)*48*e;w(n,r,t)&&(t.x=n,t.y=r)}else if(t.avoidTime>0){t.avoidTime=Math.max(0,t.avoidTime-e);let n=t.x+Math.cos(t.angle)*55*e,r=t.y+Math.sin(t.angle)*55*e;w(n,r,t)?(t.x=n,t.y=r):(t.reverseTime=.6,t.avoidTime=2.2,t.turnDirection*=-1)}else if(t.angle+=Math.max(-1.2*e,Math.min(1.2*e,T(t.turretAngle,t.angle))),i>190){let n=t.x+Math.cos(t.angle)*55*e,r=t.y+Math.sin(t.angle)*55*e;w(n,r,t)?(t.x=n,t.y=r):(t.reverseTime=.6,t.avoidTime=2.2,t.turnDirection*=-1)}i<480&&t.fireCooldown<=0&&S(t,!0)}}function O(t){for(let n=_.length-1;n>=0;n--){let r=_[n];if(r.x+=r.vx*t,r.y+=r.vy*t,r.x<0||r.x>e.width||r.y<0||r.y>e.height)_.splice(n,1);else if(b.some(e=>C(r.x,r.y,r.radius,e)))_.splice(n,1);else if(r.hostile){if(Math.hypot(r.x-y.x,r.y-y.y)<18){_.splice(n,1),y.alive=!1,g=0,A(!1);break}}else for(let e of v)if(e.alive&&Math.hypot(r.x-e.x,r.y-e.y)<20){e.alive=!1,_.splice(n,1);break}}m&&v.every(e=>!e.alive)&&A(!0),k()}function k(){o.textContent=String(v.filter(e=>e.alive).length),s.style.width=`${g}%`,s.classList.toggle(`critical`,g<=40)}function A(e){m=!1,u.textContent=e?`SECTOR CLEAR`:`TANK DISABLED`,l.textContent=e?`MISSION COMPLETE`:`MISSION FAILED`,r.classList.remove(`hidden`)}function j(e,n=!1){t.save(),t.translate(e.x,e.y),t.rotate(e.angle),t.fillStyle=n?`#9b4a32`:`#7d8c3f`,t.strokeStyle=n?`#d16b4a`:`#b1bd73`,t.lineWidth=2,t.fillRect(-17,-13,34,26),t.strokeRect(-17,-13,34,26),t.fillStyle=n?`#69382b`:`#59672f`,t.fillRect(-20,-16,8,32),t.fillRect(12,-16,8,32),t.restore(),t.save(),t.translate(e.x,e.y),t.rotate(e.turretAngle),t.fillStyle=n?`#ad5a3e`:`#99a85c`,t.fillRect(0,-3,27,6),t.beginPath(),t.arc(0,0,10,0,Math.PI*2),t.fill(),t.strokeStyle=n?`#d16b4a`:`#c3cd8c`,t.stroke(),t.restore()}function M(){t.clearRect(0,0,e.width,e.height),t.fillStyle=`#4d5832`,t.fillRect(0,0,e.width,e.height),t.strokeStyle=`rgba(193, 203, 140, 0.12)`,t.lineWidth=1;for(let n=0;n<=e.width;n+=40)t.beginPath(),t.moveTo(n,0),t.lineTo(n,e.height),t.stroke();for(let n=0;n<=e.height;n+=40)t.beginPath(),t.moveTo(0,n),t.lineTo(e.width,n),t.stroke();t.fillStyle=`#29301f`,t.fillRect(0,0,e.width,18),t.fillRect(0,e.height-18,e.width,18),t.fillRect(0,0,18,e.height),t.fillRect(e.width-18,0,18,e.height);for(let e of b)t.fillStyle=`#7b7154`,t.fillRect(e.x,e.y,e.w,e.h),t.strokeStyle=`#b2a777`,t.lineWidth=3,t.strokeRect(e.x+3,e.y+3,e.w-6,e.h-6);for(let e of v)e.alive&&j(e,!0);y.alive&&j(y);for(let e of _)t.beginPath(),t.arc(e.x,e.y,e.radius,0,Math.PI*2),t.fillStyle=e.hostile?`#ff9a62`:`#f6df79`,t.fill()}function N(e){let t=Math.min((e-h)/1e3||0,.033);h=e,m&&(E(t),D(t),O(t)),M(),requestAnimationFrame(N)}x(),m=!1,n.classList.remove(`hidden`),requestAnimationFrame(N);