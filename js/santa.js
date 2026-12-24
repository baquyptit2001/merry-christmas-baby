// 星钻圣诞树 · 星光圣诞老人驯鹿雪橇、碎钻尾迹、洒礼物盒 & 空降 Merry Christmas Baby ♥️ 祝福横幅
import * as THREE from 'three';
import { TREE_BASE_Y } from './config.js';

// 精绘暖金红白星光「驯鹿雪橇 + 圣诞老人」贴图（红鼻鲁道夫 + 金色雪橇滑板 + 星芒缰绳）
function createSantaSleighTexture() {
  const w = 720, h = 240;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');

  // 1. 柔和金色星辉背晕
  ctx.save();
  const aura = ctx.createRadialGradient(340, 128, 30, 340, 128, 320);
  aura.addColorStop(0, 'rgba(255, 240, 190, 0.22)');
  aura.addColorStop(0.55, 'rgba(255, 210, 150, 0.08)');
  aura.addColorStop(1, 'rgba(255, 210, 150, 0)');
  ctx.fillStyle = aura;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();

  // 2. 金色雪橇滑板与卷曲前翘（朝右飞行）
  ctx.save();
  ctx.shadowColor = 'rgba(255, 224, 130, 0.9)';
  ctx.shadowBlur = 12;
  ctx.strokeStyle = '#ffe082';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(64, 180);
  ctx.quadraticCurveTo(152, 194, 240, 178);
  ctx.quadraticCurveTo(266, 172, 266, 148);
  ctx.quadraticCurveTo(266, 136, 252, 136);
  ctx.stroke();

  // 雪橇金支架
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(108, 182); ctx.lineTo(118, 156);
  ctx.moveTo(202, 180); ctx.lineTo(196, 156);
  ctx.stroke();
  ctx.restore();

  // 3. 溢出礼物袋（背后鼓鼓的）
  ctx.save();
  ctx.shadowColor = 'rgba(255, 235, 190, 0.5)';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#c97a4a';
  ctx.beginPath();
  ctx.ellipse(116, 118, 28, 24, -0.22, 0, Math.PI * 2);
  ctx.fill();
  // 袋口探出的小彩盒
  ctx.fillStyle = '#ffd56b';
  ctx.fillRect(100, 90, 14, 14);
  ctx.fillStyle = '#ff6b93';
  ctx.fillRect(116, 86, 12, 14);
  ctx.fillStyle = '#6ef2ab';
  ctx.fillRect(92, 96, 12, 11);
  ctx.restore();

  // 4. 经典绯红金边雪橇车身
  ctx.save();
  ctx.shadowColor = 'rgba(255, 120, 120, 0.55)';
  ctx.shadowBlur = 10;
  const bodyGrad = ctx.createLinearGradient(80, 115, 235, 160);
  bodyGrad.addColorStop(0, '#c81e32');
  bodyGrad.addColorStop(0.55, '#e83648');
  bodyGrad.addColorStop(1, '#b5192b');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(84, 158);
  ctx.lineTo(214, 158);
  ctx.quadraticCurveTo(238, 154, 244, 126);
  ctx.quadraticCurveTo(222, 130, 198, 136);
  ctx.lineTo(132, 136);
  ctx.quadraticCurveTo(100, 114, 80, 122);
  ctx.quadraticCurveTo(72, 140, 84, 158);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#ffe599';
  ctx.stroke();
  ctx.restore();

  // 5. 圣诞老人（红袍白绒边、白胡子、尖帽绒球、挥手洒祝福）
  ctx.save();
  ctx.shadowColor = 'rgba(255, 240, 210, 0.7)';
  ctx.shadowBlur = 8;
  // 身体红袍
  ctx.fillStyle = '#e63345';
  ctx.beginPath();
  ctx.ellipse(166, 122, 20, 25, 0.08, 0, Math.PI * 2);
  ctx.fill();
  // 白毛领
  ctx.fillStyle = '#fff9f2';
  ctx.beginPath();
  ctx.ellipse(168, 102, 16, 6.5, 0.08, 0, Math.PI * 2);
  ctx.fill();
  // 扬起洒礼物的手臂
  ctx.strokeStyle = '#e63345';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(178, 112);
  ctx.quadraticCurveTo(198, 98, 210, 84);
  ctx.stroke();
  // 白手套
  ctx.fillStyle = '#fffaf0';
  ctx.beginPath();
  ctx.arc(212, 82, 5.5, 0, Math.PI * 2);
  ctx.fill();
  // 头部与白胡子
  ctx.fillStyle = '#ffe3cc';
  ctx.beginPath();
  ctx.arc(172, 90, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(177, 99, 10, 8, 0.15, 0, Math.PI * 2);
  ctx.fill();
  // 尖顶圣诞帽 + 绒球
  ctx.fillStyle = '#e63345';
  ctx.beginPath();
  ctx.moveTo(159, 85);
  ctx.quadraticCurveTo(164, 57, 138, 63);
  ctx.quadraticCurveTo(172, 68, 185, 83);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fffaf2';
  ctx.beginPath();
  ctx.ellipse(172, 84, 14, 4.2, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(136, 64, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. 金色星光缰绳
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 232, 160, 0.88)';
  ctx.lineWidth = 2;
  ctx.shadowColor = 'rgba(255, 224, 130, 0.85)';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(208, 118); ctx.quadraticCurveTo(295, 144, 392, 118);
  ctx.moveTo(208, 121); ctx.quadraticCurveTo(368, 152, 548, 108);
  ctx.stroke();
  ctx.restore();

  // 7. 奔腾星光驯鹿（领头鲁道夫带发光红鼻子）
  const drawReindeer = (ox, oy, sc, isRudolph = false) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(sc, sc);
    ctx.shadowColor = 'rgba(255, 240, 200, 0.85)';
    ctx.shadowBlur = 10;
    ctx.fillStyle = '#fff5e6';
    ctx.strokeStyle = '#fff5e6';

    // 躯干
    ctx.beginPath();
    ctx.ellipse(0, 0, 30, 12.5, -0.14, 0, Math.PI * 2);
    ctx.fill();
    // 脖颈与头
    ctx.beginPath();
    ctx.moveTo(19, -6); ctx.lineTo(36, -28); ctx.lineTo(48, -23); ctx.lineTo(29, 2);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(46, -26, 12, 7, 0.16, 0, Math.PI * 2);
    ctx.fill();
    // 鹿角
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = '#ffe29c';
    ctx.beginPath();
    ctx.moveTo(41, -32); ctx.lineTo(34, -52); ctx.moveTo(38, -42); ctx.lineTo(48, -48);
    ctx.moveTo(44, -32); ctx.lineTo(50, -49); ctx.moveTo(47, -41); ctx.lineTo(57, -43);
    ctx.stroke();
    // 腾空四腿
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#fff5e6';
    ctx.beginPath();
    ctx.moveTo(19, 6); ctx.lineTo(39, 24); ctx.lineTo(48, 19);
    ctx.moveTo(12, 9); ctx.lineTo(24, 30);
    ctx.moveTo(-19, 6); ctx.lineTo(-37, 25);
    ctx.moveTo(-13, 9); ctx.lineTo(-24, 28);
    ctx.stroke();
    // 尾巴
    ctx.beginPath();
    ctx.arc(-30, -4, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // 领头鲁道夫：亮红小鼻子与暖光晕
    if (isRudolph) {
      const ng = ctx.createRadialGradient(58, -24, 1, 58, -24, 18);
      ng.addColorStop(0, 'rgba(255, 65, 85, 1)');
      ng.addColorStop(0.35, 'rgba(255, 90, 110, 0.72)');
      ng.addColorStop(1, 'rgba(255, 90, 110, 0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(58, -24, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ff334b';
      ctx.beginPath();
      ctx.arc(57.5, -24, 4.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  drawReindeer(400, 122, 0.94, false);
  drawReindeer(560, 106, 1.02, true);

  // 8. 沿雪橇与驯鹿点缀细碎十字星芒
  const drawGlint = (gx, gy, r) => {
    ctx.save();
    ctx.translate(gx, gy);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(255, 244, 185, 0.95)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.25, -r * 0.25);
    ctx.lineTo(r, 0);
    ctx.lineTo(r * 0.25, r * 0.25);
    ctx.lineTo(0, r);
    ctx.lineTo(-r * 0.25, r * 0.25);
    ctx.lineTo(-r, 0);
    ctx.lineTo(-r * 0.25, -r * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  drawGlint(82, 178, 8);
  drawGlint(248, 152, 9);
  drawGlint(212, 82, 10);
  drawGlint(326, 128, 7);
  drawGlint(478, 118, 7);
  drawGlint(560, 92, 6);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// 精绘带丝带蝴蝶结的发光迷你碎钻礼物盒贴图
function createGiftTexture(boxHex, ribbonHex) {
  const s = 96;
  const c = document.createElement('canvas');
  c.width = s; c.height = s;
  const ctx = c.getContext('2d');

  const g = ctx.createRadialGradient(48, 50, 8, 48, 50, 44);
  g.addColorStop(0, 'rgba(255,255,255,0.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);

  ctx.fillStyle = boxHex;
  ctx.beginPath();
  ctx.roundRect(22, 30, 52, 46, 7);
  ctx.fill();

  ctx.fillStyle = ribbonHex;
  ctx.fillRect(43, 30, 10, 46);
  ctx.fillRect(22, 48, 52, 10);

  ctx.strokeStyle = ribbonHex;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.ellipse(39, 25, 9, 5.5, -0.35, 0, Math.PI * 2);
  ctx.ellipse(57, 25, 9, 5.5, 0.35, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(32, 40, 2.5, 0, Math.PI * 2);
  ctx.arc(64, 66, 2.2, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// 轻量世界空间星尘尾迹粒子池（与旋转圣诞树解耦，精准跟随雪橇）
function createLocalSparkPool(parent, maxCount) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pos = new Float32Array(maxCount * 3);
  const vel = new Float32Array(maxCount * 3);
  const col = new Float32Array(maxCount * 3);
  const life = new Float32Array(maxCount);
  const maxLife = new Float32Array(maxCount);
  const size = new Float32Array(maxCount);
  let cursor = 0;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aLife', new THREE.BufferAttribute(life, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

  const mat = new THREE.ShaderMaterial({
    vertexShader: `
      attribute float aLife;
      attribute float aSize;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vLife;
      void main() {
        vColor = color;
        vLife = clamp(aLife, 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = vLife > 0.01 ? clamp(aSize * vLife * uPixelRatio * (24.0 / max(1.0, -mv.z)), 1.5, 16.0) : 0.0;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vLife;
      void main() {
        if (vLife < 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 36.0);
        float cH = exp(-abs(uv.y) * 40.0) * exp(-abs(uv.x) * 6.0);
        float cV = exp(-abs(uv.x) * 40.0) * exp(-abs(uv.y) * 6.0);
        float shape = clamp(core + (cH + cV) * 0.85, 0.0, 1.0);
        vec3 c = mix(vColor, vec3(1.0), core * 0.45);
        gl_FragColor = vec4(c, shape * vLife);
      }
    `,
    uniforms: { uPixelRatio: { value: dpr } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
  });

  const pts = new THREE.Points(geo, mat);
  pts.renderOrder = 6;
  parent.add(pts);

  const tmpC = new THREE.Color();
  const palette = ['#ffe89e', '#ff9ec2', '#ffffff', '#7df5b8', '#ffd166'];

  function burst(x, y, z, count, speed = 1.6, upward = 0.2, customPalette) {
    const p = customPalette || palette;
    for (let k = 0; k < count; k++) {
      const idx = cursor;
      cursor = (cursor + 1) % maxCount;
      const i3 = idx * 3;
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const sp = (0.35 + Math.random() * 1.15) * speed;
      pos[i3] = x + (Math.random() - 0.5) * 0.35;
      pos[i3 + 1] = y + (Math.random() - 0.5) * 0.25;
      pos[i3 + 2] = z + (Math.random() - 0.5) * 0.3;
      vel[i3] = Math.sin(v) * Math.cos(u) * sp;
      vel[i3 + 1] = Math.cos(v) * sp * 0.7 + upward;
      vel[i3 + 2] = Math.sin(v) * Math.sin(u) * sp * 0.5;
      tmpC.set(p[Math.floor(Math.random() * p.length)]);
      col[i3] = tmpC.r; col[i3 + 1] = tmpC.g; col[i3 + 2] = tmpC.b;
      size[idx] = 3.2 + Math.random() * 5.2;
      maxLife[idx] = 0.8 + Math.random() * 1.1;
      life[idx] = 1.0;
    }
  }

  function step(dt) {
    let dirty = false;
    for (let i = 0; i < maxCount; i++) {
      if (life[i] <= 0) continue;
      dirty = true;
      life[i] -= dt / (maxLife[i] || 1);
      if (life[i] < 0) life[i] = 0;
      const i3 = i * 3;
      vel[i3] *= 0.968;
      vel[i3 + 1] = vel[i3 + 1] * 0.968 - dt * 1.1;
      vel[i3 + 2] *= 0.968;
      pos[i3] += vel[i3] * dt;
      pos[i3 + 1] += vel[i3 + 1] * dt;
      pos[i3 + 2] += vel[i3 + 2] * dt;
    }
    if (dirty) {
      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
      geo.attributes.aLife.needsUpdate = true;
      geo.attributes.aSize.needsUpdate = true;
    }
  }

  return { burst, step };
}

export function createSantaSystem(scene, emitBurstFn, camera, onAfterDrop) {
  const santaGroup = new THREE.Group();
  scene.add(santaGroup);

  const sleighTex = createSantaSleighTexture();
  const sleighMat = new THREE.SpriteMaterial({
    map: sleighTex,
    color: 0xffffff,
    transparent: true,
    opacity: 0,
    blending: THREE.NormalBlending,
    depthWrite: false,
  });
  const sleighSprite = new THREE.Sprite(sleighMat);
  sleighSprite.scale.set(12.6, 4.2, 1);
  sleighSprite.renderOrder = 8;
  sleighSprite.visible = false;
  santaGroup.add(sleighSprite);

  const localSparks = createLocalSparkPool(santaGroup, 750);

  const giftTexList = [
    createGiftTexture('#ff7aa2', '#fff4cc'), // 玫红 + 香槟金丝带
    createGiftTexture('#ef4444', '#ffe88a'), // 圣诞红 + 暖金丝带
    createGiftTexture('#ffd86b', '#ffffff'), // 香槟金 + 钻白丝带
    createGiftTexture('#52e894', '#fff0c2'), // 翡翠绿 + 暖金丝带
  ];

  // DOM 祝福横幅控制器（从圣诞老人雪橇位置精准轻盈飘落）
  const dropEl = document.getElementById('santaDrop');
  const projVec = new THREE.Vector3();
  const dropState = {
    active: false,
    age: 0,
    startX: 0,
    startY: 0,
    droppedThisPass: false,
    afterDropFired: false,
  };
  const DROP_SETTLE_TIME = 2.85;
  const DROP_HOLD_END = 14.5;
  const DROP_FADE_END = 16.0;

  function triggerBannerDrop(worldPos) {
    if (!dropEl) return;
    let sx = window.innerWidth * 0.5;
    let sy = window.innerHeight * 0.22;
    if (camera) {
      projVec.copy(worldPos).project(camera);
      sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
      sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
    }
    dropState.startX = Math.max(window.innerWidth * 0.14, Math.min(window.innerWidth * 0.86, sx));
    dropState.startY = Math.max(window.innerHeight * 0.12, Math.min(window.innerHeight * 0.42, sy));
    dropState.age = 0;
    dropState.active = true;
    dropState.afterDropFired = false;
    dropEl.hidden = false;
    dropEl.style.opacity = '0';
    dropEl.style.transform = `translate3d(${dropState.startX}px, ${dropState.startY}px, 0) translate(-50%, -22%) scale(0.32)`;
  }

  function updateBanner(dt) {
    if (!dropEl || !dropState.active) return;
    dropState.age += dt;
    const t = dropState.age;

    if (t >= DROP_FADE_END) {
      dropState.active = false;
      dropEl.hidden = true;
      return;
    }

    const targetX = window.innerWidth * 0.5;
    const targetY = window.innerHeight * 0.62;

    if (t < DROP_SETTLE_TIME) {
      const p = t / DROP_SETTLE_TIME;
      // 轻柔降落伞减速曲线
      const easeY = 1 - Math.pow(1 - p, 2.6);
      const easeX = 1 - Math.pow(1 - p, 2.1);
      const swayX = Math.sin(t * 3.15) * Math.exp(-t * 0.72) * 34;
      const swayRot = Math.sin(t * 3.15) * Math.exp(-t * 0.65) * 8.5;
      const x = dropState.startX + (targetX - dropState.startX) * easeX + swayX;
      const y = dropState.startY + (targetY - dropState.startY) * easeY;
      const sc = 0.34 + (1.0 - 0.34) * (1 - Math.pow(1 - p, 2.4));
      const op = Math.min(1, p * 3.8);
      dropEl.style.opacity = op.toFixed(3);
      dropEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${sc.toFixed(3)}) rotate(${swayRot.toFixed(2)}deg)`;
    } else if (t < DROP_HOLD_END) {
      if (!dropState.afterDropFired) {
        dropState.afterDropFired = true;
        if (onAfterDrop) onAfterDrop();
      }
      const idleT = t - DROP_SETTLE_TIME;
      const bobY = Math.sin(idleT * 1.45) * 6.5;
      const swayX = Math.sin(idleT * 0.95) * 4.5;
      const rot = Math.sin(idleT * 1.15) * 1.4;
      dropEl.style.opacity = '1';
      dropEl.style.transform = `translate3d(${(targetX + swayX).toFixed(1)}px, ${(targetY + bobY).toFixed(1)}px, 0) translate(-50%, -50%) scale(1) rotate(${rot.toFixed(2)}deg)`;
    } else {
      const f = (t - DROP_HOLD_END) / (DROP_FADE_END - DROP_HOLD_END);
      const easeF = f * f;
      const y = targetY - easeF * 34;
      dropEl.style.opacity = Math.max(0, 1 - easeF).toFixed(3);
      dropEl.style.transform = `translate3d(${targetX.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(1 + easeF * 0.05).toFixed(3)})`;
    }
  }

  const gifts = [];
  let flying = false;
  let flyT = 0;
  let dropTimer = 0;
  let trailTimer = 0;
  let autoCooldown = 5.5; // 首趟约 5.5s 起飞，恰好在树顶北极星绽放瞬间掠过中心并空降祝福！

  function launchSanta() {
    flying = true;
    flyT = 0;
    dropTimer = 0;
    trailTimer = 0;
    dropState.droppedThisPass = false;
    sleighSprite.visible = true;
  }

  function spawnGift(x, y, z) {
    const tex = giftTexList[Math.floor(Math.random() * giftTexList.length)];
    const mat = new THREE.SpriteMaterial({
      map: tex, transparent: true, opacity: 0.98, depthWrite: false,
    });
    const sp = new THREE.Sprite(mat);
    const sz = 0.78 + Math.random() * 0.42;
    sp.scale.set(sz, sz, 1);
    sp.renderOrder = 7;
    sp.position.set(x - 1.8, y - 0.35, z + (Math.random() - 0.5) * 1.4);
    santaGroup.add(sp);
    gifts.push({
      sp,
      vx: (Math.random() - 0.5) * 1.5,
      vy: -1.9 - Math.random() * 1.5,
      rotSpeed: (Math.random() - 0.5) * 2.4,
      swayPhase: Math.random() * Math.PI * 2,
    });
  }

  function update(dt, elapsed) {
    if (!flying) {
      autoCooldown -= dt;
      if (autoCooldown <= 0) {
        launchSanta();
        autoCooldown = 23.0;
      }
    } else {
      flyT += dt * 0.095; // 约 10.5 秒从左向右优雅飞越绿钻圣诞树上方夜空
      if (flyT >= 1.0) {
        flying = false;
        sleighSprite.visible = false;
      } else {
        const x = -28 + flyT * 56;
        const y = 8.4 + Math.sin(flyT * Math.PI) * 1.9 + Math.sin(elapsed * 2.4) * 0.24;
        const z = 3.8;
        sleighSprite.position.set(x, y, z);
        const edgeFade = Math.sin(Math.min(1, flyT) * Math.PI);
        sleighMat.opacity = Math.min(0.98, edgeFade * 2.8);

        // 沿雪橇滑板持续撒落暖金粉白星尘尾迹
        trailTimer += dt;
        if (trailTimer >= 0.05) {
          trailTimer = 0;
          localSparks.burst(x - 3.9, y - 0.55, z, 3, 0.85, 0.1);
        }

        // 掠过画面中心偏左时：爆出璀璨心愿星花，空降「Merry Christmas Baby ♥️」
        if (!dropState.droppedThisPass && flyT >= 0.42) {
          dropState.droppedThisPass = true;
          localSparks.burst(x - 1.2, y - 0.4, z, 42, 2.2, 0.45, ['#ff8cb4', '#ffe89e', '#ffffff', '#ff5c8a']);
          triggerBannerDrop(sleighSprite.position);
        }

        // 沿途每隔 0.34 秒洒下一颗彩色丝带礼物盒
        dropTimer += dt;
        if (flyT > 0.10 && flyT < 0.88 && dropTimer >= 0.34) {
          dropTimer = 0;
          spawnGift(x, y, z);
          localSparks.burst(x - 1.8, y - 0.25, z, 8, 0.95, 0.15);
          if (emitBurstFn) emitBurstFn(x - 1.6, y - 0.2, z, 6, 0.75, 0.1);
        }
      }
    }

    // 更新飘落的礼物盒：轻盈摇曳下落，落入银河海面时化作碎钻星花
    for (let i = gifts.length - 1; i >= 0; i--) {
      const g = gifts[i];
      g.sp.position.x += (g.vx + Math.sin(elapsed * 2.2 + g.swayPhase) * 0.55) * dt;
      g.sp.position.y += g.vy * dt;
      g.sp.material.rotation += g.rotSpeed * dt;
      if (g.sp.position.y <= TREE_BASE_Y + 0.2) {
        localSparks.burst(g.sp.position.x, TREE_BASE_Y + 0.2, g.sp.position.z, 16, 1.35, 1.2);
        if (emitBurstFn) emitBurstFn(g.sp.position.x, TREE_BASE_Y + 0.15, g.sp.position.z, 12, 0.9, 1.1);
        santaGroup.remove(g.sp);
        g.sp.material.dispose();
        gifts.splice(i, 1);
      }
    }

    localSparks.step(dt);
    updateBanner(dt);
  }

  function setTheme(_th) {
    // 保留圣诞老人绯红金白本色，使其在翠绿圣诞树夜空中格外醒目浪漫
  }

  return { launchSanta, update, setTheme };
}
