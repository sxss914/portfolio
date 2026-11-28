export const meta = {
  name: 'Hydra',
  author: 'session-hunter',
  theme: 'veil',
};

// A many-headed serpent of the Veil: a coiled base on the ground, a knot of necks rising
// from it, and a head on each neck. How many heads, how long the necks run and which way
// they lean all come from the rng, so no two seeds carry the same crown of heads.

export function createCharacter({ THREE, seed, rng }) {
  const root = new THREE.Group();

  const headCount = rng.int(3, 7);
  const coilR = rng.range(0.34, 0.56);
  const bodyR = rng.range(0.13, 0.20);
  const coilTurns = rng.int(2, 4);
  const neckLen = rng.range(0.42, 0.85);
  const neckR = bodyR * rng.range(0.34, 0.48);
  const headLen = rng.range(0.10, 0.20);
  const fangCount = rng.int(2, 4);
  const spikeCount = rng.int(0, 7);

  const scaleHue = rng.range(0.30, 0.44);
  const scaleColor = rng.color({ hue: [scaleHue - 0.03, scaleHue + 0.03], sat: [0.26, 0.58], light: [0.18, 0.34] });
  const bellyColor = rng.color({ hue: [scaleHue - 0.02, scaleHue + 0.05], sat: [0.16, 0.40], light: [0.36, 0.52] });
  const crestColor = rng.color({ hue: [scaleHue - 0.06, scaleHue + 0.02], sat: [0.30, 0.62], light: [0.12, 0.24] });
  const eyeColor = rng.color({ hue: [0.10, 0.16], sat: [0.80, 1.0], light: [0.50, 0.66] });

  const scaleMat = new THREE.MeshStandardMaterial({ color: scaleColor, roughness: rng.range(0.62, 0.88), metalness: 0.05 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: bellyColor, roughness: 0.78 });
  const crestMat = new THREE.MeshStandardMaterial({ color: crestColor, roughness: 0.70, side: THREE.DoubleSide });
  const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });
  const fangMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.42 });

  // ---- coiled base: a stack of flattened rings that climbs off the floor
  let coilY = bodyR * 0.55;
  let prevR = coilR;
  for (let i = 0; i < coilTurns; i++) {
    const r = coilR * (1.0 - i * rng.range(0.10, 0.20));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(r, bodyR * rng.range(0.85, 1.10), 7, rng.int(14, 20)), scaleMat);
    ring.position.y = coilY;
    ring.rotation.x = Math.PI * 0.5;
    ring.rotation.z = rng.range(0, Math.PI * 2);
    root.add(ring);
    coilY += bodyR * rng.range(0.70, 1.05);
    prevR = r;
  }

  const crownY = coilY + bodyR * 0.20;
  const neckBase = new THREE.Mesh(new THREE.SphereGeometry(prevR * rng.range(0.42, 0.58), rng.int(10, 14), rng.int(8, 11)), scaleMat);
  neckBase.position.y = crownY;
  root.add(neckBase);

  // ---- necks: one per head, fanned around the base and leaning out by their own amount
  for (let i = 0; i < headCount; i++) {
    const a = (i / headCount) * Math.PI * 2 + rng.range(-0.22, 0.22);
    const lean = rng.range(0.20, 0.72);
    const len = neckLen * rng.range(0.72, 1.15);
    const segs = rng.int(2, 4);
    let px = Math.cos(a) * prevR * 0.34;
    let pz = Math.sin(a) * prevR * 0.34;
    let py = crownY;
    let dirX = Math.cos(a) * lean;
    let dirZ = Math.sin(a) * lean;
    let dirY = 1.0;
    for (let s = 0; s < segs; s++) {
      const t = 1 / segs;
      const nx = px + dirX * len * t * 0.72;
      const nz = pz + dirZ * len * t * 0.72;
      const ny = py + dirY * len * t;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(neckR * (1 - 0.12 * s), neckR * (1.05 - 0.10 * s), len * t, rng.int(7, 10), 1, false),
        scaleMat);
      seg.position.set((px + nx) * 0.5, (py + ny) * 0.5, (pz + nz) * 0.5);
      seg.rotation.z = -Math.atan2(nx - px, ny - py);
      seg.rotation.x = Math.atan2(nz - pz, ny - py);
      root.add(seg);
      px = nx; py = ny; pz = nz;
      dirX *= 1.10; dirZ *= 1.10; dirY = Math.max(0.35, dirY * 0.94);
    }

    // ---- the head on this neck: a wedge skull with a hinge jaw
    const headYaw = a - Math.PI * 0.5;
    const head = new THREE.Mesh(new THREE.ConeGeometry(neckR * rng.range(1.25, 1.80), headLen, rng.int(8, 12), 1, false), scaleMat);
    head.position.set(px, py + headLen * 0.20, pz);
    head.rotation.x = Math.PI * 0.5 - rng.range(0.05, 0.35);
    head.rotation.z = rng.range(-0.25, 0.25);
    root.add(head);

    const jaw = new THREE.Mesh(new THREE.ConeGeometry(neckR * rng.range(0.85, 1.20), headLen * rng.range(0.65, 0.90), 8, 1, false), bellyMat);
    jaw.position.set(px, py + headLen * 0.04, pz + headLen * rng.range(0.10, 0.26));
    jaw.rotation.x = Math.PI * 0.5 + rng.range(0.15, 0.55);
    root.add(jaw);

    for (let f = 0; f < fangCount; f++) {
      const fang = new THREE.Mesh(new THREE.ConeGeometry(neckR * 0.10, neckR * rng.range(0.55, 1.0), 4, 1, false), fangMat);
      fang.position.set(
        px + (f % 2 === 0 ? -1 : 1) * neckR * rng.range(0.30, 0.55),
        py + headLen * rng.range(-0.02, 0.10),
        pz + headLen * rng.range(0.34, 0.52)
      );
      fang.rotation.x = Math.PI;
      root.add(fang);
    }

    for (let e = 0; e < 2; e++) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(neckR * rng.range(0.20, 0.32), 6, 5), eyeMat);
      eye.position.set(
        px + (e === 0 ? -1 : 1) * neckR * rng.range(0.35, 0.60),
        py + headLen * rng.range(0.16, 0.32),
        pz + headLen * rng.range(0.10, 0.26)
      );
      root.add(eye);
    }

    // hood crest behind the head
    if (rng.chance(0.6)) {
      const crest = new THREE.Mesh(new THREE.PlaneGeometry(neckR * rng.range(2.0, 3.4), neckR * rng.range(2.2, 3.6)), crestMat);
      crest.position.set(px, py + headLen * 0.10, pz - neckR * rng.range(0.30, 0.70));
      crest.rotation.y = headYaw;
      root.add(crest);
    }
  }

  // ---- dorsal spikes on the coil
  for (let i = 0; i < spikeCount; i++) {
    const a = rng.range(0, Math.PI * 2);
    const sp = new THREE.Mesh(new THREE.ConeGeometry(bodyR * rng.range(0.14, 0.26), rng.range(0.05, 0.16), 5, 1, false), crestMat);
    sp.position.set(Math.cos(a) * prevR * rng.range(0.7, 1.0), coilY * rng.range(0.2, 0.9), Math.sin(a) * prevR * rng.range(0.7, 1.0));
    sp.rotation.z = rng.range(-0.4, 0.4);
    root.add(sp);
  }

  // ---- normalise only when the body falls outside the allowed band
  const box = new THREE.Box3().setFromObject(root);
  const rawH = Math.max(0.001, box.max.y - box.min.y);
  const k = Math.min(2.15, Math.max(1.25, rawH)) / rawH;
  root.scale.setScalar(k);
  const box2 = new THREE.Box3().setFromObject(root);
  root.position.y -= box2.min.y;

  root.userData.hydra = {
    bob: rng.range(0.004, 0.014),
    sway: rng.range(0.006, 0.018),
    rate: rng.range(0.30, 0.70),
    phase: rng.range(0, Math.PI * 2),
    seed,
  };

  return root;
}

export function update(object, t) {
  const d = object.userData.hydra;
  if (!d) return;
  const s = Math.sin(t * d.rate + d.phase);
  object.position.y = Math.abs(d.bob * (0.5 + 0.5 * s));
  object.rotation.y = d.sway * 2.0 * s;
}
