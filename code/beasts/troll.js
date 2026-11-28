export const meta = {
  name: 'Troll',
  author: 'session-hunter',
  theme: 'camp',
};

// A lumbering camp troll: hunched shoulders, a heavy belly, long arms that nearly
// reach the ground, two tusks, a knot of warts across the hide and a club dragging
// beside one fist. Every proportion comes from the rng that is handed in.

export function createCharacter({ THREE, seed, rng }) {
  const root = new THREE.Group();

  const height = rng.range(1.62, 2.10);
  const legLen = height * rng.range(0.30, 0.38);
  const hipR = rng.range(0.26, 0.38);
  const bellyR = hipR * rng.range(1.45, 1.95);
  const chestR = hipR * rng.range(1.05, 1.35);
  const armLen = height * rng.range(0.46, 0.58);
  const armR = rng.range(0.075, 0.115);
  const hunch = rng.range(0.10, 0.28);
  const wartCount = rng.int(8, 22);
  const tuskLen = rng.range(0.06, 0.14);
  const clubSide = rng.sign();
  const hasClub = rng.chance(0.85);
  const legSpread = rng.range(0.16, 0.30);

  const hideHue = rng.range(0.22, 0.33);
  const hideColor = rng.color({ hue: [hideHue - 0.03, hideHue + 0.03], sat: [0.14, 0.38], light: [0.18, 0.34] });
  const bellyColor = rng.color({ hue: [hideHue - 0.02, hideHue + 0.04], sat: [0.10, 0.30], light: [0.30, 0.46] });
  const wartColor = rng.color({ hue: [hideHue - 0.06, hideHue + 0.02], sat: [0.20, 0.45], light: [0.12, 0.24] });
  const boneColor = rng.color({ hue: [0.10, 0.15], sat: [0.06, 0.20], light: [0.70, 0.86] });

  const hideMat = new THREE.MeshStandardMaterial({ color: hideColor, roughness: rng.range(0.82, 0.98), metalness: 0.0 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: bellyColor, roughness: 0.9 });
  const wartMat = new THREE.MeshStandardMaterial({ color: wartColor, roughness: 0.95 });
  const boneMat = new THREE.MeshStandardMaterial({ color: boneColor, roughness: 0.6 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.92 });

  // ---- legs: short, thick, splayed.
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(hipR * 0.44, hipR * 0.58, legLen, rng.int(8, 11), 1, false), hideMat);
    leg.position.set(side * legSpread, legLen * 0.5, 0);
    leg.rotation.z = -side * rng.range(0.04, 0.14);
    root.add(leg);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(hipR * 0.52, 8, 6), hideMat);
    foot.position.set(side * legSpread * 1.25, hipR * 0.20, rng.range(0.04, 0.10));
    foot.scale.set(1.0, 0.62, 1.5);
    root.add(foot);
  }

  // ---- hips and the big belly.
  const hips = new THREE.Mesh(new THREE.SphereGeometry(hipR, 10, 8), hideMat);
  hips.position.y = legLen + hipR * 0.55;
  hips.scale.set(1.15, 0.85, 1.0);
  root.add(hips);

  const bellyY = legLen + hipR * 1.05 + bellyR * 0.55;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(bellyR, rng.int(12, 16), rng.int(10, 13)), bellyMat);
  belly.position.set(0, bellyY, bellyR * rng.range(0.10, 0.28));
  belly.scale.set(rng.range(1.0, 1.20), rng.range(0.92, 1.10), rng.range(0.90, 1.05));
  root.add(belly);

  // ---- chest and hunched shoulders.
  const chestY = bellyY + bellyR * 0.72;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(chestR, 10, 8), hideMat);
  chest.position.set(0, chestY, -hunch * 0.20);
  chest.scale.set(rng.range(1.10, 1.35), rng.range(0.80, 0.98), rng.range(0.85, 1.0));
  root.add(chest);

  const shoulderY = chestY + chestR * 0.55;
  const shoulderR = chestR * rng.range(1.15, 1.45);

  // ---- neck and head, pushed forward by the hunch.
  const headR = rng.range(0.13, 0.19);
  const headY = shoulderY + headR * rng.range(1.0, 1.3);
  const head = new THREE.Mesh(new THREE.SphereGeometry(headR, rng.int(10, 14), rng.int(9, 12)), hideMat);
  head.position.set(0, headY, rng.range(0.06, 0.20));
  head.scale.set(rng.range(1.0, 1.18), rng.range(0.88, 1.02), rng.range(1.0, 1.16));
  root.add(head);

  const brow = new THREE.Mesh(new THREE.BoxGeometry(headR * 1.6, headR * 0.26, headR * 0.55), hideMat);
  brow.position.set(0, headY + headR * 0.34, head.position.z + headR * 0.62);
  root.add(brow);

  // small dark eyes set close under the brow
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x140f0a });
  const eyeR = headR * rng.range(0.10, 0.16);
  for (let i = 0; i < 2; i++) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 6, 5), eyeMat);
    eye.position.set((i === 0 ? -1 : 1) * headR * 0.36, headY + headR * 0.12, head.position.z + headR * 0.88);
    root.add(eye);
  }

  // ---- tusks jutting up from the lower jaw.
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const tusk = new THREE.Mesh(
      new THREE.ConeGeometry(headR * rng.range(0.11, 0.17), tuskLen, 6, 1, false), boneMat);
    tusk.position.set(side * headR * 0.44, headY - headR * 0.62, head.position.z + headR * 0.62);
    tusk.rotation.z = -side * rng.range(0.10, 0.30);
    tusk.rotation.x = rng.range(-0.20, 0.05);
    root.add(tusk);
  }

  // ---- long arms: upper, fore and a heavy fist.
  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const outSw = rng.range(0.16, 0.34);
    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(armR * 0.86, armR * 1.05, armLen * 0.52, 8, 1, false), hideMat);
    upper.position.set(side * (shoulderR * 0.72 + outSw * 0.5), shoulderY - armLen * 0.22, 0);
    upper.rotation.z = side * rng.range(0.26, 0.52);
    root.add(upper);
    const fore = new THREE.Mesh(
      new THREE.CylinderGeometry(armR * 0.80, armR * 1.10, armLen * 0.54, 8, 1, false), hideMat);
    fore.position.set(side * (shoulderR * 0.92 + outSw), shoulderY - armLen * 0.70, rng.range(-0.04, 0.10));
    fore.rotation.z = side * rng.range(0.02, 0.16);
    root.add(fore);
    const fist = new THREE.Mesh(new THREE.SphereGeometry(armR * rng.range(1.25, 1.70), 8, 6), hideMat);
    fist.position.set(side * (shoulderR * 0.98 + outSw), shoulderY - armLen * 1.00, rng.range(0.02, 0.14));
    root.add(fist);
  }

  // ---- club: a knotted shaft held low on one side.
  if (hasClub) {
    const shaftH = height * rng.range(0.55, 0.75);
    const club = new THREE.Mesh(
      new THREE.CylinderGeometry(rng.range(0.045, 0.070), rng.range(0.030, 0.045), shaftH, 8, 1, false), woodMat);
    const cx = clubSide * (shoulderR * 0.98 + 0.30);
    club.position.set(cx, shaftH * 0.52, rng.range(0.10, 0.22));
    club.rotation.z = -clubSide * rng.range(0.10, 0.30);
    root.add(club);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(rng.range(0.075, 0.115), 8, 6), woodMat);
    knob.position.set(cx - clubSide * shaftH * 0.10, shaftH + 0.02, club.position.z);
    root.add(knob);
  }

  // ---- warts scattered over the hide.
  for (let i = 0; i < wartCount; i++) {
    const a = rng.range(0, Math.PI * 2);
    const y = rng.range(legLen * 0.4, shoulderY - 0.10);
    const rad = bellyR * rng.range(0.55, 1.02);
    const w = new THREE.Mesh(new THREE.SphereGeometry(rng.range(0.012, 0.034), 5, 4), wartMat);
    w.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad * 0.85 + belly.position.z * 0.4);
    root.add(w);
  }

  // ---- normalise: the parts are stacked from seed-driven sizes, so measure the
  // assembled body and bring it inside the allowed height band with the feet on 0.
  const box = new THREE.Box3().setFromObject(root);
  const rawH = Math.max(0.001, box.max.y - box.min.y);
  const targetH = Math.min(2.15, Math.max(1.62, rawH));
  const k = targetH / rawH;
  root.scale.setScalar(k);
  const box2 = new THREE.Box3().setFromObject(root);
  root.position.y -= box2.min.y;

  root.userData.troll = {
    sway: rng.range(0.008, 0.020),
    rate: rng.range(0.35, 0.70),
    phase: rng.range(0, Math.PI * 2),
    seed,
  };

  return root;
}

export function update(object, t) {
  const d = object.userData.troll;
  if (!d) return;
  const s = Math.sin(t * d.rate + d.phase);
  object.rotation.z = d.sway * s;
  object.position.y = Math.abs(d.sway * 0.35 * Math.cos(t * d.rate * 2 + d.phase));
}
