// 03-physics-ai: 三校区统一大世界闭环车流（三校区同时运转 + 跨校干道车流 + 距离视距裁剪 + 真实物理碰撞动量）
import * as T from 'three';
import { ORIGINS } from './places.js';

const CAR_COLORS = [0xe2e8f0, 0x3b82f6, 0x10b981, 0xf59e0b, 0x64748b, 0xef4444];

// 各校区内部闭环主干道（本地坐标自动平移到统一世界坐标）
const RAW_CAMPUS_LOOPS = {
  yuelu: [
    [280, 680], [260, 405], [220, 200], [255, 16], [52, -120],
    [15, 28], [130, 210], [235, 420],
  ],
  xiaoxiang: [
    [735, -165], [420, -88], [210, -48], [18, -108], [-110, -28],
    [4, 126], [115, 118], [350, 92], [360, 225], [430, -40],
  ],
  lunan: [
    [168, -162], [100, -146], [92, -296], [154, -282], [198, -48],
    [12, 330], [-165, 60], [38, -220],
  ],
};

// 跨校市政主干道往返巡游车流（世界坐标，麓山南路与清水路/后湖校外路线）
const INTERCAMPUS_LOOPS = [
  [
    [-355, -438], [-262, -456], [-165, -481], [-36, -543], [36, -569],
    [-36, -540], [-165, -478], [-262, -453],
  ],
  [
    [18, 406], [102, 498], [238, 608], [398, 724], [485, 848],
    [488, 844], [395, 720], [235, 604], [99, 494],
  ],
];

function buildCarMesh(colorHex) {
  const g = new T.Group();
  const bodyMat = new T.MeshStandardMaterial({ color: colorHex, roughness: 0.45, metalness: 0.18 });
  const darkMat = new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const glassMat = new T.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.3 });
  const headMat = new T.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new T.MeshBasicMaterial({ color: 0xf43f5e });

  const chassis = new T.Mesh(new T.BoxGeometry(1.78, 0.62, 3.85), bodyMat);
  chassis.position.y = 0.52;
  chassis.castShadow = true;
  chassis.receiveShadow = true;
  g.add(chassis);

  const cabin = new T.Mesh(new T.BoxGeometry(1.52, 0.56, 1.95), glassMat);
  cabin.position.set(0, 1.05, -0.15);
  cabin.castShadow = true;
  g.add(cabin);

  const wheelGeo = new T.CylinderGeometry(0.32, 0.32, 0.22, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-0.86, 1.18], [0.86, 1.18], [-0.86, -1.18], [0.86, -1.18]]) {
    const w = new T.Mesh(wheelGeo, darkMat);
    w.position.set(wx, 0.32, wz);
    g.add(w);
  }

  for (const lx of [-0.58, 0.58]) {
    const hl = new T.Mesh(new T.BoxGeometry(0.28, 0.14, 0.08), headMat);
    hl.position.set(lx, 0.56, 1.94);
    g.add(hl);
    const tl = new T.Mesh(new T.BoxGeometry(0.30, 0.14, 0.08), tailMat);
    tl.position.set(lx, 0.56, -1.94);
    g.add(tl);
  }
  return g;
}

function sampleLoop(pts) {
  const dense = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const steps = Math.max(4, Math.ceil(segLen / 18));
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      dense.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return dense;
}

export function createGtaTraffic(scene, s, { onCollision }) {
  const group = new T.Group();
  scene.add(group);
  let cars = [];
  let ready = false;
  let pedHitCooldown = 0;
  let carHitCooldown = 0;

  function spawnLoop(worldPts, count, zone, colorOffset, baseSpeed) {
    const path = sampleLoop(worldPts);
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i / count) * path.length);
      const [px, pz] = path[idx];
      const [nx, nz] = path[(idx + 1) % path.length];
      const mesh = buildCarMesh(CAR_COLORS[(i + colorOffset) % CAR_COLORS.length]);
      const gy = zone.ground(px, pz);
      const py = gy > -100 ? gy : 0;
      const yaw = Math.atan2(nx - px, nz - pz);
      mesh.position.set(px, py, pz);
      mesh.rotation.y = yaw;
      group.add(mesh);
      cars.push({
        mesh,
        path,
        idx,
        t: 0,
        x: px,
        y: py,
        z: pz,
        yaw,
        maxSpeed: baseSpeed + (i % 3) * 0.9,
        speed: 5.5,
      });
    }
  }

  function init(zone) {
    for (const c of cars) group.remove(c.mesh);
    cars = [];
    if (!zone) return;
    let offset = 0;
    for (const [cid, rawLoop] of Object.entries(RAW_CAMPUS_LOOPS)) {
      const [ox, , oz] = ORIGINS[cid];
      const worldPts = rawLoop.map(([x, z]) => [x + ox, z + oz]);
      spawnLoop(worldPts, 6, zone, offset, 8.6);
      offset += 2;
    }
    for (const worldPts of INTERCAMPUS_LOOPS) {
      spawnLoop(worldPts, 2, zone, offset, 10.2);
      offset += 1;
    }
    ready = true;
  }

  function reset(campusId, zone) {
    if (!ready && zone) init(zone);
  }

  function update(dt, zone, indoor, crowd) {
    group.visible = !indoor && !s.sky;
    if (indoor || s.sky || !zone || dt <= 0) return;
    if (!ready) init(zone);

    pedHitCooldown = Math.max(0, pedHitCooldown - dt);
    carHitCooldown = Math.max(0, carHitCooldown - dt);

    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      const dPlayer = Math.hypot(c.x - s.x, c.z - s.z);
      // 距离玩家 420m 以外的车辆隐藏并低频跳过物理计算，保证三校区同屏 60 FPS
      c.mesh.visible = dPlayer < 420;
      if (dPlayer > 520) continue;

      const a = c.path[c.idx];
      const b = c.path[(c.idx + 1) % c.path.length];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const segLen = Math.max(1, Math.hypot(dx, dz));
      const dirX = dx / segLen;
      const dirZ = dz / segLen;

      let targetSpeed = c.maxSpeed;
      for (let j = 0; j < cars.length; j++) {
        if (i === j) continue;
        const o = cars[j];
        const rx = o.x - c.x;
        const rz = o.z - c.z;
        const ahead = rx * dirX + rz * dirZ;
        const side = Math.abs(rx * dirZ - rz * dirX);
        if (ahead > 0 && ahead < 13 && side < 2.2) {
          targetSpeed = Math.min(targetSpeed, ahead < 6.5 ? 0 : c.maxSpeed * ((ahead - 6.5) / 6.5));
        }
      }
      const prx = s.x - c.x;
      const prz = s.z - c.z;
      const pAhead = prx * dirX + prz * dirZ;
      const pSide = Math.abs(prx * dirZ - prz * dirX);
      if (pAhead > 0.5 && pAhead < 11.5 && pSide < 2.3) {
        targetSpeed = Math.min(targetSpeed, pAhead < 5.2 ? 0 : targetSpeed * 0.35);
      }

      const accel = targetSpeed < c.speed ? 12 : 3.2;
      c.speed += (targetSpeed - c.speed) * Math.min(1, dt * accel);
      c.t += (c.speed * dt) / segLen;
      while (c.t >= 1) {
        c.t -= 1;
        c.idx = (c.idx + 1) % c.path.length;
      }

      const pa = c.path[c.idx];
      const pb = c.path[(c.idx + 1) % c.path.length];
      c.x = pa[0] + (pb[0] - pa[0]) * c.t;
      c.z = pa[1] + (pb[1] - pa[1]) * c.t;
      const gy = zone.ground(c.x, c.z);
      if (gy > -100) c.y += (gy - c.y) * Math.min(1, dt * 10);
      const wantYaw = Math.atan2(pb[0] - pa[0], pb[1] - pa[1]);
      const diff = Math.atan2(Math.sin(wantYaw - c.yaw), Math.cos(wantYaw - c.yaw));
      c.yaw += diff * Math.min(1, dt * 6);
      c.mesh.position.set(c.x, c.y, c.z);
      c.mesh.rotation.y = c.yaw;

      const cdx = s.x - c.x;
      const cdz = s.z - c.z;
      const cd = Math.hypot(cdx, cdz);
      if (cd < 2.05 && cd > 0.01) {
        const push = 2.08 - cd;
        const nx = cdx / cd;
        const nz = cdz / cd;
        s.x += nx * push;
        s.z += nz * push;
        if (s.ride) s.velocity *= -0.32;
        if (carHitCooldown <= 0 && (s.speed > 2.2 || c.speed > 2.2)) {
          carHitCooldown = 2.2;
          onCollision?.({ kind: 'car', speed: Math.max(s.speed, c.speed) });
        }
      }
    }

    if (crowd?.list && (s.ride || s.speed > 2.8)) {
      for (const p of crowd.list) {
        if (!p.active) continue;
        const dx = s.x - p.x;
        const dz = s.z - p.z;
        const d = Math.hypot(dx, dz);
        const minR = s.ride ? 1.05 : 0.72;
        if (d > 0.01 && d < minR) {
          const nx = dx / d;
          const nz = dz / d;
          const overlap = minR - d;
          s.x += nx * overlap * 0.55;
          s.z += nz * overlap * 0.55;
          p.x -= nx * overlap * 0.9;
          p.z -= nz * overlap * 0.9;
          p.wait = Math.max(p.wait || 0, 1.8);
          if (s.ride) {
            const impactSpeed = Math.abs(s.velocity);
            s.velocity *= 0.25;
            if (pedHitCooldown <= 0 && impactSpeed > 3.5) {
              pedHitCooldown = 2.6;
              onCollision?.({ kind: 'pedestrian', name: p.name, speed: impactSpeed });
            }
          }
        }
      }
    }
  }

  return { init, reset, update, group };
}
