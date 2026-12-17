/* Mozart: concierge de voz con figura holográfica y widgets */
window.MOZART_SVG = (u)=>`
<svg class="mz-fig" viewBox="0 0 300 360" aria-hidden="true">
 <defs>
  <linearGradient id="mzHolo${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bff6ff"/><stop offset="1" stop-color="#5fd6ff"/></linearGradient>
  <linearGradient id="mzWig${u}" x1="0" x2="1"><stop offset="0" stop-color="#e9fbff"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#cdeefa"/></linearGradient>
  <linearGradient id="mzRed${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a6e"/><stop offset="1" stop-color="#b3132f"/></linearGradient>
  <filter id="mzGlow${u}"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <g class="mz-back"><!-- coleta con moño -->
  <path d="M186 196 C 214 214, 222 240, 214 270" stroke="url(#mzWig${u})" stroke-width="15" fill="none" stroke-linecap="round" opacity=".95"/>
  <g class="mz-bow"><path d="M204 214 l-22 -14 l2 26 z M204 214 l22 -14 l-2 26 z" fill="#1d2440" stroke="#8fe6ff" stroke-width="1.5"/><circle cx="204" cy="214" r="5.5" fill="#2a3358" stroke="#8fe6ff"/></g>
 </g>
 <g class="mz-body" filter="url(#mzGlow${u})">
  <path d="M50 360 C 56 290, 96 262, 150 258 C 204 262, 244 290, 250 360 Z" fill="url(#mzRed${u})" opacity=".85" stroke="#ff9aa8" stroke-width="2"/>
  <path d="M104 268 L150 312 L196 268" fill="none" stroke="#ffd27a" stroke-width="3" opacity=".9"/>
  <path d="M128 262 C 138 290, 162 290, 172 262 C 178 288, 168 318, 150 330 C 132 318, 122 288, 128 262 Z" fill="#f4fbff" opacity=".95" stroke="#bff6ff"/>
  <path d="M138 286 q12 8 24 0 M136 302 q14 9 28 0" stroke="#9fdff2" stroke-width="2" fill="none"/>
 </g>
 <g class="mz-head" filter="url(#mzGlow${u})">
  <rect x="134" y="222" width="32" height="40" rx="12" fill="url(#mzHolo${u})" opacity=".55"/>
  <ellipse cx="150" cy="172" rx="48" ry="60" fill="url(#mzHolo${u})" opacity=".8" stroke="#c8f7ff" stroke-width="2"/>
  <path d="M94 160 C 86 92, 118 62, 150 60 C 184 60, 214 92, 206 160 C 200 132, 188 124, 150 122 C 112 124, 100 132, 94 160 Z" fill="url(#mzWig${u})" stroke="#ffffff" stroke-width="1.5"/>
  <g fill="url(#mzWig${u})" stroke="#d8f6ff" stroke-width="1.5"><rect x="84" y="146" width="24" height="17" rx="8.5"/><rect x="84" y="165" width="24" height="17" rx="8.5"/><rect x="192" y="146" width="24" height="17" rx="8.5"/><rect x="192" y="165" width="24" height="17" rx="8.5"/><path d="M118 92 q32 -14 64 0" stroke="#d8f6ff" stroke-width="2" fill="none"/><path d="M112 104 q38 -14 76 0" stroke="#d8f6ff" stroke-width="2" fill="none"/></g>
  <g class="mz-eyes" fill="#e9fdff"><ellipse cx="132" cy="168" rx="6" ry="4.2"/><ellipse cx="168" cy="168" rx="6" ry="4.2"/></g>
  <path d="M124 156 q8 -6 16 0 M160 156 q8 -6 16 0" stroke="#e9fdff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M150 172 q-4 16 2 22" stroke="#bff6ff" stroke-width="2" fill="none"/>
  <ellipse class="mz-mouth" cx="150" cy="208" rx="11" ry="2.4" fill="#ff8fa3"/>
  <circle cx="122" cy="196" r="7" fill="#ff8fb3" opacity=".25"/><circle cx="178" cy="196" r="7" fill="#ff8fb3" opacity=".25"/>
 </g>
</svg>`;
