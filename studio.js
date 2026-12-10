/* Nexora interactive studio. Procedural teaching geometry; no patient files or services. */
(() => {
  'use strict';
  const root = document.querySelector('#studio-app');
  if (!root) return;

  const translations = {
    en: {
      demo: 'Illustrative model', upper: 'Upper dental arch', drag: 'Drag to rotate · Pinch or scroll to zoom',
      model: '3D dental arch demonstration. Use arrow keys to rotate, plus and minus to zoom, Home to reset.',
      initial: 'Initial arrangement', final: 'Illustrative target', stage: 'Stage', of: 'of',
      stageTitle: 'Explore the stages', stageDesc: 'Move through a simplified alignment example and compare a digital scan with a transparent shell.',
      scan: 'Digital scan', shell: 'Aligner view', views: 'Model view', play: 'Play stages', pause: 'Pause',
      reset: 'Reset view', left: 'Rotate left', right: 'Rotate right', up: 'Tilt up', down: 'Tilt down',
      zoomIn: 'Zoom in', zoomOut: 'Zoom out', range: 'Illustrative alignment stage',
      note: 'This synthetic model demonstrates the experience only. It cannot predict treatment outcomes or replace a patient-specific plan.',
      fallback: '3D rendering is unavailable on this device. The stage controls describe an illustrative sequence.'
    },
    sq: {
      demo: 'Model ilustrues', upper: 'Harku i sipërm dentar', drag: 'Tërhiqni për të rrotulluar · Zmadhoni me dy gishta ose me rrotën e miut',
      model: 'Demonstrim 3D i harkut dentar. Përdorni shigjetat për rrotullim, plus dhe minus për zmadhim, Home për rivendosje.',
      initial: 'Pozicioni fillestar', final: 'Pozicioni ilustrues përfundimtar', stage: 'Faza', of: 'nga',
      stageTitle: 'Eksploroni fazat', stageDesc: 'Ndiqni një shembull të thjeshtuar të drejtimit të dhëmbëve dhe krahasoni skanimin digjital me një maskë transparente.',
      scan: 'Skanim digjital', shell: 'Pamja me maskë', views: 'Pamja e modelit', play: 'Luaj fazat', pause: 'Pauzë',
      reset: 'Rivendos pamjen', left: 'Rrotullo majtas', right: 'Rrotullo djathtas', up: 'Ano lart', down: 'Ano poshtë',
      zoomIn: 'Zmadho', zoomOut: 'Zvogëlo', range: 'Faza ilustruese e drejtimit',
      note: 'Ky model sintetik shërben vetëm si demonstrim. Nuk parashikon rezultatet e trajtimit dhe nuk zëvendëson planin individual të pacientit.',
      fallback: 'Pamja 3D nuk është në dispozicion në këtë pajisje. Kontrollet paraqesin fazat ilustruese.'
    },
    mk: {
      demo: 'Илустративен модел', upper: 'Горен дентален лак', drag: 'Повлечете за ротација · Користете два прста или тркало за зумирање',
      model: '3Д демонстрација на дентален лак. Користете стрелки за ротација, плус и минус за зумирање, Home за ресетирање.',
      initial: 'Почетна положба', final: 'Илустративна целна положба', stage: 'Фаза', of: 'од',
      stageTitle: 'Истражете ги фазите', stageDesc: 'Погледнете поедноставен пример на порамнување и споредете дигитален скен со проѕирна фолија.',
      scan: 'Дигитален скен', shell: 'Приказ со алајнер', views: 'Приказ на моделот', play: 'Пушти ги фазите', pause: 'Пауза',
      reset: 'Ресетирај приказ', left: 'Ротирај лево', right: 'Ротирај десно', up: 'Навали нагоре', down: 'Навали надолу',
      zoomIn: 'Зголеми', zoomOut: 'Намали', range: 'Илустративна фаза на порамнување',
      note: 'Овој синтетички модел служи само за демонстрација. Не предвидува исход од третманот и не го заменува индивидуалниот план за пациентот.',
      fallback: '3Д приказот не е достапен на овој уред. Контролите ги прикажуваат илустративните фази.'
    }
  };

  const svg = (path) => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  const rotate = svg('<path d="M4 11a8 8 0 1 1 2 6M4 11V5m0 6h6"/>');
  const rotateRight = svg('<path d="M20 11a8 8 0 1 0-2 6m2-6V5m0 6h-6"/>');
  const zoomInIcon = svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10.5h5m-2.5-2.5v5"/>');
  const zoomOutIcon = svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5M8 10.5h5"/>');
  const resetIcon = svg('<path d="M3 12a9 9 0 1 1 3 6M3 12V6m0 6h6"/><path d="M12 7v5l3 2"/>');
  const playIcon = svg('<path d="m9 5 12 7-12 7z" fill="currentColor" stroke="none"/>');
  const pauseIcon = svg('<path d="M9 5v14m6-14v14" stroke-width="3"/>');
  const scanIcon = svg('<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5M7 12h10"/>');
  const shellIcon = svg('<path d="M4 7c2 0 3 2.5 3 6 0 4 2 6 5 6s5-2 5-6c0-3.5 1-6 3-6M4 7c1 5 3.5 8 8 8s7-3 8-8"/>');

  root.innerHTML = `
    <div class="studio-frame">
      <div class="studio-viewer">
        <div class="studio-vignette" aria-hidden="true"></div>
        <div class="studio-view-top">
          <span class="studio-demo"><i></i><span data-studio-text="demo"></span></span>
          <span class="studio-view-name" data-studio-text="upper"></span>
        </div>
        <div class="studio-canvas-wrap">
          <canvas class="studio-canvas" tabindex="0" role="img" data-studio-label="model"></canvas>
          <div class="studio-fallback" hidden><img src="${document.documentElement.dataset.base||'./'}assets/images/hero.webp" alt=""><span data-studio-text="fallback"></span></div>
          <div class="studio-axis" aria-hidden="true"><svg viewBox="0 0 52 52"><path d="M13 37 13 12M13 37l27 0M13 37l15-15" stroke-width="1.4" fill="none" stroke="#9aa5cb" stroke-linecap="round"/><path d="m10 15 3-4 3 4m21 19 4 3-4 3m-13-18 5-2-1 5" stroke-width="1.4" fill="none" stroke="#c4c8e6"/><text x="11" y="9" fill="#c4c8e6">Y</text><text x="43" y="40" fill="#c4c8e6">X</text><text x="29" y="18" fill="#c4c8e6">Z</text></svg></div>
        </div>
        <div class="studio-view-bottom">
          <span class="studio-instruction" data-studio-text="drag"></span>
          <div class="studio-tools">
            <button type="button" data-studio-action="left" data-studio-label="left">${rotate}</button>
            <button type="button" data-studio-action="right" data-studio-label="right">${rotateRight}</button>
            <button type="button" data-studio-action="up" data-studio-label="up">${svg('<path d="m6 15 6-6 6 6"/>')}</button>
            <button type="button" data-studio-action="down" data-studio-label="down">${svg('<path d="m6 9 6 6 6-6"/>')}</button>
            <button type="button" data-studio-action="zoomOut" data-studio-label="zoomOut">${zoomOutIcon}</button>
            <button type="button" data-studio-action="zoomIn" data-studio-label="zoomIn">${zoomInIcon}</button>
          </div>
        </div>
      </div>
      <aside class="studio-control">
        <div class="studio-control-heading">
          <h3 data-studio-text="stageTitle"></h3><p data-studio-text="stageDesc"></p>
        </div>
        <div class="studio-modes" role="group" data-studio-label="views">
          <button type="button" data-studio-mode="scan" aria-pressed="true">${scanIcon}<span data-studio-text="scan"></span></button>
          <button type="button" data-studio-mode="shell" aria-pressed="false">${shellIcon}<span data-studio-text="shell"></span></button>
        </div>
        <div class="studio-stage-box">
          <div class="studio-stage-indicator">
            <span data-studio-text="stage"></span>
            <div><strong class="studio-stage-number">01</strong><small> / 08</small></div>
          </div>
          <input type="range" min="1" max="8" step="1" value="1" class="studio-range" data-studio-label="range">
          <div class="studio-timeline" aria-hidden="true">${'<i></i>'.repeat(8)}</div>
          <div class="studio-endpoints"><span data-studio-text="initial"></span><span data-studio-text="final"></span></div>
        </div>
        <div class="studio-actions">
          <button type="button" class="studio-play"><span class="studio-play-icon">${playIcon}</span><span class="studio-play-text"></span></button>
          <button type="button" class="studio-reset" data-studio-action="reset">${resetIcon}<span data-studio-text="reset"></span></button>
        </div>
        <p class="studio-note">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.1"/>')}<span data-studio-text="note"></span></p>
      </aside>
    </div>`;

  const stageCount = 8;
  const range = root.querySelector('.studio-range');
  const play = root.querySelector('.studio-play');
  const canvasWrap = root.querySelector('.studio-canvas-wrap');
  let canvas = root.querySelector('.studio-canvas');
  let dictionary = translations.en;

  let stage = 1, displayedStage = 0, mode = 'scan', timer = 0, frame = 0, transitionStart = 0;
  let startingStage = 0;
  const view = { yaw: -0.21, pitch: 0.79, zoom: 1 };
  const initialView = { ...view };
  const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const motionDisabled = () => reduceMotion.matches || document.documentElement.dataset.motion === 'off';
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  function syncUI() {
    root.querySelector('.studio-stage-number').textContent = String(stage).padStart(2, '0');
    range.value = stage;
    range.style.setProperty('--progress', ((stage - 1) / (stageCount - 1) * 100) + '%');
    range.setAttribute('aria-valuetext', dictionary.stage + ' ' + stage + ' ' + dictionary.of + ' ' + stageCount);
    root.querySelectorAll('.studio-timeline i').forEach((dot, index) => dot.classList.toggle('is-visited', index < stage));
    root.querySelectorAll('[data-studio-mode]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.studioMode === mode));
    });
    root.querySelector('.studio-play-icon').innerHTML = timer ? pauseIcon : playIcon;
    root.querySelector('.studio-play-text').textContent = timer ? dictionary.pause : dictionary.play;
    play.setAttribute('aria-pressed', String(Boolean(timer)));
  }
  function applyLanguage() {
    dictionary = translations[document.documentElement.lang.slice(0, 2).toLowerCase()] || translations.en;
    root.querySelectorAll('[data-studio-text]').forEach(node => { node.textContent = dictionary[node.dataset.studioText]; });
    root.querySelectorAll('[data-studio-label]').forEach(node => {
      const label = dictionary[node.dataset.studioLabel];
      node.setAttribute('aria-label', label);
      if (node.tagName === 'BUTTON') node.title = label;
    });
    syncUI();
  }
  applyLanguage();

  /* Build indexed, smooth-normal meshes with consistent winding. */
  function meshFromRows(rows, sides) {
    const positions = [], indices = [];
    rows.forEach(row => row.forEach(p => positions.push(...p)));
    for (let i = 0; i < rows.length - 1; i++) {
      for (let j = 0; j < sides; j++) {
        const a = i*sides+j, b = a+sides, c = (i+1)*sides+(j+1)%sides, d = i*sides+(j+1)%sides;
        indices.push(a,b,c,a,c,d);
      }
    }
    const normals = new Float32Array(positions.length);
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i]*3, b = indices[i+1]*3, c = indices[i+2]*3;
      const ux = positions[b]-positions[a], uy = positions[b+1]-positions[a+1], uz = positions[b+2]-positions[a+2];
      const vx = positions[c]-positions[a], vy = positions[c+1]-positions[a+1], vz = positions[c+2]-positions[a+2];
      const nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx;
      for (const k of [a,b,c]) { normals[k]+=nx; normals[k+1]+=ny; normals[k+2]+=nz; }
    }
    for (let i=0; i<normals.length; i+=3) {
      const length = Math.hypot(normals[i], normals[i+1], normals[i+2]) || 1;
      normals[i]/=length; normals[i+1]/=length; normals[i+2]/=length;
    }
    return { positions: new Float32Array(positions), normals, indices: new Uint16Array(indices) };
  }
  const rx=3.62, rz=3.95, archZ=-1.42, sides=24;
  const rad = Math.PI/180;
  function crownMesh(kind, shell) {
    const dims = {
      central:[.43,.34,1.37], lateral:[.345,.33,1.24], canine:[.39,.40,1.40],
      premolar:[.44,.47,1.09], molar:[.53,.535,1.02]
    }[kind];
    const isAnterior = kind === 'central' || kind === 'lateral';
    const [a,b,height] = dims;
    const rxLocal=a+(shell ? .066 : 0), rzLocal=b+(shell ? .067 : 0);
    const h=height+(shell ? .075 : 0);
    const profile = isAnterior ? [
      [0,.58,.65],[.12,.75,.87],[.26,.91,.99],[.43,1,1],[.59,.99,.93],[.74,.98,.83],
      [.86,.96,.68],[.94,.92,.49],[.98,.83,.24],[.996,.62,.065],[.996,.012,.012]
    ] : [
      [0,.68,.68],[.12,.87,.87],[.26,.97,.97],[.43,1,1],[.59,.99,.99],[.74,.96,.96],
      [.86,.88,.88],[.94,.68,.68],[.97,.43,.43],[.96,.18,.18],[.96,.012,.012]
    ];
    const exponent = kind==='canine' ? .83 : isAnterior ? .69 : .66;
    const rows = profile.map(([t,r,depth], index) => Array.from({length:sides}, (_,j) => {
      const angle=2*Math.PI*j/sides, c=Math.cos(angle), s=Math.sin(angle);
      const taper = index > 6 ? (index - 6) / 4 : 0;
      let y=t*h;
      if (kind==='canine') y += taper*.165*(1-r)/.99;
      if (kind==='premolar' || kind==='molar') {
        y += Math.sin(t*Math.PI*.5) * taper * r * (kind==='molar' ? .104 : .08) * Math.cos((kind==='molar'?4:2)*angle);
        y -= taper*.078*(1-r);
      }
      if (isAnterior) y += taper*.035*(1-Math.abs(c)) - taper*.016*Math.abs(c);
      const drift = isAnterior ? .038*Math.sin(t*Math.PI) : .015*Math.sin(t*Math.PI);
      return [
        rxLocal*r*Math.sign(c)*Math.pow(Math.abs(c),exponent),
        y+(shell?.025:0),
        rzLocal*depth*Math.sign(s)*Math.pow(Math.abs(s),exponent)+drift
      ];
    }));
    rows.unshift(Array.from({length:sides},(_,j)=>{
      const angle=j*2*Math.PI/sides;
      return [.002*Math.cos(angle),shell?.025:0,.002*Math.sin(angle)];
    }));
    return meshFromRows(rows, sides);
  }

  function jawMesh(shell = false) {
    const count=60, sides=24, rows=[];
    for (let i=0;i<=count;i++) {
      const angle=(-98+196*i/count)*rad;
      const x=rx*Math.sin(angle), z=rz*Math.cos(angle)+archZ;
      const tx=rx*Math.cos(angle), tz=-rz*Math.sin(angle), tangentLength=Math.hypot(tx,tz);
      const nx=-tz/tangentLength, nz=tx/tangentLength;
      const taper=Math.min(1,i*.44,(count-i)*.44);
      rows.push(Array.from({length:sides},(_,j)=>{
        const f=j*2*Math.PI/sides;
        const w=(shell ? .46+.075*Math.abs(Math.sin(angle)) : .61+.10*Math.abs(Math.sin(angle)))*taper;
        const width=w*Math.cos(f);
        return [x+nx*width,(shell?.19:-.21)+(shell?.075:.36)*taper*Math.sin(f),z+nz*width];
      }));
    }
    return meshFromRows(rows,sides);
  }
  const kinds=['central','lateral','canine','premolar','premolar','molar','molar'];
  const angles=[6.65,18.9,31.1,43.8,57,72.7,88.1];
  const meshTypes={};
  for (const kind of new Set(kinds)) {
    meshTypes[kind]={ tooth:crownMesh(kind,false), shell:crownMesh(kind,true) };
  }
  const gumMesh=jawMesh();
  const shellEdgeMesh=jawMesh(true);
  const teeth=[];
  // Small synthetic offsets resolve gradually toward the evenly spaced reference arch.
  const rotations=[[-.34,.27,-.31,.10,-.11,.04,0],[.21,-.34,.24,-.11,.10,0,.03]];
  const radialOffsets=[[.10,-.27,.16,-.13,.05,0,.02],[-.21,.19,-.19,.095,-.04,0,0]];
  const tangentialOffsets=[[.035,.075,-.05,.03,0,0,0],[-.045,-.07,.07,-.035,0,0,0]];
  for (let side=0;side<2;side++) for (let i=0;i<kinds.length;i++) {
    const angle=(side===0?-1:1)*angles[i]*rad;
    const dx=rx*Math.cos(angle), dz=-rz*Math.sin(angle);
    const length=Math.hypot(dx,dz);
    teeth.push({
      kind:kinds[i], x:rx*Math.sin(angle), z:rz*Math.cos(angle)+archZ,
      yaw:Math.atan2(-dz,dx), nx:-dz/length, nz:dx/length,
      tx:dx/length, tz:dz/length,
      offset:radialOffsets[side][i], tangent:tangentialOffsets[side][i], rotation:rotations[side][i]
    });
  }
  function positionsFor(progress) {
    const remaining=1-progress;
    return teeth.map(tooth=>({
      ...tooth,
      x:tooth.x+remaining*(tooth.nx*tooth.offset+tooth.tx*tooth.tangent),
      z:tooth.z+remaining*(tooth.nz*tooth.offset+tooth.tz*tooth.tangent),
      y:.025, yaw:tooth.yaw+remaining*tooth.rotation
    }));
  }
  function sceneFor(progress, selectedMode) {
    const shellMode=selectedMode==='shell';
    const teethAt=positionsFor(progress);
    const objects=[{
      mesh:gumMesh, x:0,y:0,z:0,yaw:0, color:shellMode?[.54,.31,.40]:[.37,.40,.56], type:0
    }];
    teethAt.forEach((tooth,i)=>{
      const variation=i%3*.018;
      objects.push({ mesh:meshTypes[tooth.kind].tooth, ...tooth,
        color:shellMode?[.87+variation,.86+variation,.80+variation]:[.70+variation,.77+variation,.91+variation], type:1 });
    });
    if(shellMode) {
      objects.push({mesh:shellEdgeMesh,x:0,y:0,z:0,yaw:0,color:[.54,.69,.98],type:2});
      teethAt.forEach(tooth=>objects.push({
        mesh:meshTypes[tooth.kind].shell, ...tooth, color:[.54,.69,.98], type:2
      }));
    }
    return objects;
  }

  function makeWebGLRenderer(target) {
    const gl=target.getContext('webgl', {alpha:true,antialias:true,premultipliedAlpha:true,depth:true});
    if(!gl) throw new Error('WebGL unavailable');
    const vert=`
      attribute vec3 aPosition;
      attribute vec3 aNormal;
      uniform vec3 uTranslation;
      uniform vec2 uObjectRotate;
      uniform vec2 uYaw;
      uniform vec2 uPitch;
      uniform float uAspect;
      uniform float uZoom;
      varying vec3 vNormal;
      varying vec3 vPosition;
      vec3 rotateYaw(vec3 p, vec2 rotation){return vec3(rotation.x*p.x+rotation.y*p.z,p.y,-rotation.y*p.x+rotation.x*p.z);}
      vec3 rotatePitch(vec3 p, vec2 rotation){return vec3(p.x,rotation.x*p.y-rotation.y*p.z,rotation.y*p.y+rotation.x*p.z);}
      void main(){
        vec3 world=rotateYaw(aPosition,uObjectRotate)+uTranslation;
        vec3 position=rotatePitch(rotateYaw(world,uYaw),uPitch);
        vPosition=position;
        vNormal=rotatePitch(rotateYaw(rotateYaw(aNormal,uObjectRotate),uYaw),uPitch);
        float w=17.0-position.z;
        float f=4.25*uZoom;
        gl_Position=vec4(position.x*f/uAspect,position.y*f,w*1.03046-1.01523,w);
      }`;
    const frag=`
      precision mediump float;
      uniform vec3 uColor;
      uniform float uType;
      varying vec3 vPosition;
      varying vec3 vNormal;
      void main(){
        vec3 n=normalize(vNormal);
        vec3 light=normalize(vec3(-.55,.82,.95));
        vec3 rimLight=normalize(vec3(.84,.36,-.65));
        vec3 fill=normalize(vec3(.78,-.10,.48));
        vec3 viewDir=normalize(vec3(0.0,0.0,17.0)-vPosition);
        float diffuse=max(dot(n,light),0.);
        float rim=max(dot(n,rimLight),0.);
        float fillValue=max(dot(n,fill),0.);
        float facing=max(dot(n,viewDir),0.);
        float fresnel=pow(1.-facing,2.4);
        vec3 halfV=normalize(light+viewDir);
        float gloss=pow(max(dot(n,halfV),0.),uType==0.?15.:uType==1.?45.:95.);
        float secondary=pow(max(dot(n,normalize(fill+viewDir)),0.),uType==2.?68.:40.);
        vec3 color=uColor*(.36+.60*diffuse+.20*fillValue)+vec3(.45,.53,.92)*rim*.22;
        color+=vec3(1.,.95,.86)*gloss*(uType==0.?.13:uType==1.?.29:.90);
        color+=vec3(.53,.70,1.)*secondary*.20;
        if(uType==2.){
          color=mix(vec3(.39,.56,.89),vec3(.80,.88,1.),fresnel);
          color+=vec3(1.0,.96,.86)*gloss*.94+vec3(.63,.78,1.)*secondary*.42;
          gl_FragColor=vec4(color,.12+.42*fresnel+.37*gloss);
        }else{
          gl_FragColor=vec4(color+fresnel*vec3(.14,.18,.28)*.18,1.);
        }
      }`;
    function compile(type,source) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source);gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      return shader;
    }
    const program=gl.createProgram();
    gl.attachShader(program,compile(gl.VERTEX_SHADER,vert));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,frag));
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    const aPosition=gl.getAttribLocation(program,'aPosition'), aNormal=gl.getAttribLocation(program,'aNormal');
    const uniforms={};
    ['uTranslation','uObjectRotate','uYaw','uPitch','uAspect','uZoom','uColor','uType'].forEach(name=>{
      uniforms[name]=gl.getUniformLocation(program,name);
    });
    const resources=new Map();
    function upload(mesh) {
      if(resources.has(mesh)) return resources.get(mesh);
      const positions=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,positions);gl.bufferData(gl.ARRAY_BUFFER,mesh.positions,gl.STATIC_DRAW);
      const normals=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,normals);gl.bufferData(gl.ARRAY_BUFFER,mesh.normals,gl.STATIC_DRAW);
      const indices=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW);
      const resource={positions,normals,indices,count:mesh.indices.length};
      resources.set(mesh,resource);return resource;
    }
    const renderer={
      gpu:true,
      render(progress,selectedMode,currentView) {
        gl.viewport(0,0,target.width,target.height);
        gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.BACK);
        gl.frontFace(gl.CCW);
        gl.uniform2f(uniforms.uYaw,Math.cos(currentView.yaw),Math.sin(currentView.yaw));
        gl.uniform2f(uniforms.uPitch,Math.cos(currentView.pitch),Math.sin(currentView.pitch));
        gl.uniform1f(uniforms.uAspect,target.width/target.height);
        // Preserve the whole arch when the model area narrows.
        gl.uniform1f(uniforms.uZoom,currentView.zoom*Math.min(1,(target.width/target.height)/1.22));
        gl.enableVertexAttribArray(aPosition);gl.enableVertexAttribArray(aNormal);
        const scene=sceneFor(progress,selectedMode);
        function draw(obj) {
          const resource=upload(obj.mesh);
          gl.bindBuffer(gl.ARRAY_BUFFER,resource.positions);gl.vertexAttribPointer(aPosition,3,gl.FLOAT,false,0,0);
          gl.bindBuffer(gl.ARRAY_BUFFER,resource.normals);gl.vertexAttribPointer(aNormal,3,gl.FLOAT,false,0,0);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,resource.indices);
          gl.uniform3f(uniforms.uTranslation,obj.x,obj.y,obj.z);
          gl.uniform2f(uniforms.uObjectRotate,Math.cos(obj.yaw),Math.sin(obj.yaw));
          gl.uniform3f(uniforms.uColor,...obj.color);
          gl.uniform1f(uniforms.uType,obj.type);
          gl.drawElements(gl.TRIANGLES,resource.count,gl.UNSIGNED_SHORT,0);
        }
        gl.disable(gl.BLEND);gl.depthMask(true);
        scene.filter(obj=>obj.type!==2).forEach(draw);
        gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        scene.filter(obj=>obj.type===2).sort((a,b)=>transformedDepth(a,currentView)-transformedDepth(b,currentView)).forEach(draw);
        gl.depthMask(true);gl.disable(gl.BLEND);
      }
    };
    return renderer;
  }
  function transformedDepth(obj,currentView) {
    return (obj.z*Math.cos(currentView.yaw)-obj.x*Math.sin(currentView.yaw))*Math.cos(currentView.pitch)+obj.y*Math.sin(currentView.pitch);
  }

  // The fallback projects and lights the same 3D meshes without WebGL.
  function makeCanvasRenderer(target) {
    const ctx=target.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');
    return {
      gpu:false,
      render(progress,selectedMode,currentView) {
        const width=target.width,height=target.height,aspect=width/height;
        const scale=4.25*currentView.zoom*Math.min(1,aspect/1.22);
        const cy=Math.cos(currentView.yaw), sy=Math.sin(currentView.yaw);
        const cp=Math.cos(currentView.pitch), sp=Math.sin(currentView.pitch);
        const rotate=(x,y,z,c,s)=>[x*c+z*s,y,-x*s+z*c];
        const transformed=(x,y,z)=>{
          const v=rotate(x,y,z,cy,sy);
          return [v[0],v[1]*cp-v[2]*sp,v[1]*sp+v[2]*cp];
        };
        const faces=[];
        for(const obj of sceneFor(progress,selectedMode)) {
          const points=[],normals=[];
          const c=Math.cos(obj.yaw),s=Math.sin(obj.yaw);
          const mesh=obj.mesh;
          for(let i=0;i<mesh.positions.length;i+=3) {
            const local=rotate(mesh.positions[i],mesh.positions[i+1],mesh.positions[i+2],c,s);
            const t=transformed(local[0]+obj.x,local[1]+obj.y,local[2]+obj.z);
            const factor=height*.5*scale/(17-t[2]);
            points.push([width*.5+t[0]*factor,height*.5-t[1]*factor,t[2]]);
            const localNormal=rotate(mesh.normals[i],mesh.normals[i+1],mesh.normals[i+2],c,s);
            normals.push(transformed(...localNormal));
          }
          for(let i=0;i<mesh.indices.length;i+=3) {
            const a=mesh.indices[i], b=mesh.indices[i+1], d=mesh.indices[i+2];
            const p=points[a],q=points[b],r=points[d];
            const facing=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
            if(facing>=0) continue;
            const n=[0,1,2].map(j=>(normals[a][j]+normals[b][j]+normals[d][j])/3);
            const diffuse=Math.max(0,-.407*n[0]+.61*n[1]+.68*n[2]);
            const rim=Math.max(0,.72*n[0]+.31*n[1]-.56*n[2]);
            const fill=Math.max(0,.84*n[0]-.10*n[1]+.53*n[2]);
            const gloss=Math.pow(Math.max(0,-.23*n[0]+.35*n[1]+.91*n[2]),obj.type===0?12:obj.type===1?26:48);
            const edge=Math.pow(1-clamp(n[2],0,1),2.4);
            const rgb=obj.type===2
              ? [.39+.41*edge+.65*gloss,.56+.32*edge+.65*gloss,.89+.11*edge+.65*gloss]
              : obj.color.map((color,j)=>color*(.35+.60*diffuse+.20*fill)+[.45,.53,.92][j]*rim*.22+gloss*(obj.type===0?.14:.25));
            const alpha=obj.type===2?.13+.40*edge+.35*gloss:1;
            faces.push({p,q,r,depth:(p[2]+q[2]+r[2])/3,color:rgb.map(v=>Math.round(clamp(v,0,1)*255)),alpha});
          }
        }
        faces.sort((a,b)=>a.depth-b.depth);
        ctx.clearRect(0,0,width,height);
        for(const face of faces){
          ctx.fillStyle='rgba('+face.color.join(',')+','+face.alpha+')';
          ctx.beginPath();ctx.moveTo(face.p[0],face.p[1]);ctx.lineTo(face.q[0],face.q[1]);ctx.lineTo(face.r[0],face.r[1]);ctx.closePath();ctx.fill();
          if(face.alpha===1){ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.8;ctx.stroke();}
        }
      }
    };
  }

  let renderer;
  try {renderer=makeWebGLRenderer(canvas);}
  catch(error) {
    const replacement=canvas.cloneNode(false);
    canvas.replaceWith(replacement);canvas=replacement;
    try{renderer=makeCanvasRenderer(canvas);}catch{renderer=null;}
  }
  if(!renderer){
    canvas.hidden=true;
    root.querySelector('.studio-fallback').hidden=false;
  }

  function resize() {
    if(!renderer) return;
    const rect=canvas.getBoundingClientRect();
    if(!rect.width||!rect.height) return;
    const ratio=Math.min(window.devicePixelRatio||1,renderer.gpu?2:1.25);
    canvas.width=Math.max(1,Math.round(rect.width*ratio));
    canvas.height=Math.max(1,Math.round(rect.height*ratio));
    renderer.render(displayedStage,mode,view);
  }
  function draw() {
    if(renderer && canvas.width && canvas.height) renderer.render(displayedStage,mode,view);
  }
  function animate(now) {
    frame=0;
    const t=clamp((now-transitionStart)/360,0,1);
    displayedStage=startingStage+((stage-1)/(stageCount-1)-startingStage)*(1-Math.pow(1-t,3));
    draw();
    if(t<1) frame=requestAnimationFrame(animate);
  }
  function setStage(value) {
    stage=clamp(Math.round(value),1,stageCount);
    if(frame) cancelAnimationFrame(frame);
    frame=0;
    if(motionDisabled()||!renderer||!renderer.gpu){
      displayedStage=(stage-1)/(stageCount-1);draw();
    }else{
      startingStage=displayedStage;transitionStart=performance.now();frame=requestAnimationFrame(animate);
    }
    syncUI();
  }
  function stopPlayback() {
    if(timer) clearInterval(timer);
    timer=0;syncUI();
  }
  function startPlayback() {
    if(stage===stageCount) setStage(1);
    timer=setInterval(()=>{
      if(stage===stageCount){stopPlayback();return;}
      setStage(stage+1);
    },1000);
    syncUI();
  }
  const pointers=new Map();
  let lastDistance=0;
  let inputFrame=0;
  function queueDraw() {
    if(!inputFrame) inputFrame=requestAnimationFrame(()=>{inputFrame=0;draw();});
  }
  function pointerDown(event) {
    if(event.button!==undefined&&event.button!==0)return;
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    canvas.setPointerCapture?.(event.pointerId);
    canvas.classList.add('is-dragging');
    if(pointers.size===2) lastDistance=pointerDistance();
  }
  function pointerDistance() {
    const [a,b]=[...pointers.values()];
    return Math.hypot(a.x-b.x,a.y-b.y);
  }
  function pointerMove(event) {
    const previous=pointers.get(event.pointerId);
    if(!previous)return;
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    if(pointers.size===1) {
      view.yaw+=(event.clientX-previous.x)*.008;
      view.pitch=clamp(view.pitch-(event.clientY-previous.y)*.006,-1.4,1.43);
    }else if(pointers.size===2){
      const distance=pointerDistance();
      if(lastDistance>0) view.zoom=clamp(view.zoom*distance/lastDistance,.66,1.65);
      lastDistance=distance;
    }
    queueDraw();
  }
  function pointerEnd(event) {
    pointers.delete(event.pointerId);
    lastDistance=0;
    if(!pointers.size) canvas.classList.remove('is-dragging');
  }
  function action(name) {
    switch(name){
      case 'left':view.yaw-=.24;break;
      case 'right':view.yaw+=.24;break;
      case 'up':view.pitch=clamp(view.pitch+.19,-1.4,1.43);break;
      case 'down':view.pitch=clamp(view.pitch-.19,-1.4,1.43);break;
      case 'zoomOut':view.zoom=clamp(view.zoom-.12,.66,1.65);break;
      case 'zoomIn':view.zoom=clamp(view.zoom+.12,.66,1.65);break;
      case 'reset':Object.assign(view,initialView);break;
      default:return;
    }
    draw();
  }

  canvas.addEventListener('pointerdown',pointerDown);
  canvas.addEventListener('pointermove',pointerMove);
  ['pointerup','pointercancel','lostpointercapture'].forEach(type=>canvas.addEventListener(type,pointerEnd));
  canvas.addEventListener('wheel',event=>{
    if(document.activeElement!==canvas&&!event.ctrlKey) return;
    event.preventDefault();
    view.zoom=clamp(view.zoom-event.deltaY*.0014,.66,1.65);queueDraw();
  },{passive:false});
  canvas.addEventListener('keydown',event=>{
    const keys={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down','+':'zoomIn','=':'zoomIn','-':'zoomOut',Home:'reset'};
    if(keys[event.key]){event.preventDefault();action(keys[event.key]);}
  });
  root.querySelectorAll('[data-studio-action]').forEach(button=>button.addEventListener('click',()=>action(button.dataset.studioAction)));
  root.querySelectorAll('[data-studio-mode]').forEach(button=>button.addEventListener('click',()=>{
    mode=button.dataset.studioMode;syncUI();draw();
  }));
  range.addEventListener('input',()=>{stopPlayback();setStage(Number(range.value));});
  range.addEventListener('keydown',event=>{
    const changes={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:2,PageDown:-2};
    let value;
    if(event.key==='Home')value=1;
    else if(event.key==='End')value=stageCount;
    else if(event.key in changes)value=stage+changes[event.key];
    else return;
    event.preventDefault();stopPlayback();setStage(value);
  });
  play.addEventListener('click',()=>timer?stopPlayback():startPlayback());
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer)stopPlayback();});
  function syncMotion() {
    if(!motionDisabled()) return;
    if(timer) stopPlayback();
    if(frame) {
      cancelAnimationFrame(frame);frame=0;
      displayedStage=(stage-1)/(stageCount-1);draw();
    }
  }
  document.addEventListener('nx-motion-change',syncMotion);
  reduceMotion.addEventListener?.('change',syncMotion);
  if('ResizeObserver' in window) new ResizeObserver(resize).observe(canvasWrap);
  else window.addEventListener('resize',resize);
  new MutationObserver(applyLanguage).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();});
  canvas.addEventListener('webglcontextrestored',()=>{
    try{renderer=makeWebGLRenderer(canvas);resize();}catch{}
  });
  resize();
})();
