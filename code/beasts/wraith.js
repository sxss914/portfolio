export const meta = {
  name: 'Wraith',
  author: 'session-hunter',
  theme: 'spectre',
};

// A hooded, floating spectre: no legs, a tattered hem that pools on the ground,
// a dark void under the hood and one cold light. Everything comes from the rng
// that is handed in, so the same seed always rebuilds the same Wraith.

export function createCharacter({ THREE, seed, rng }) {
  const root = new THREE.Group();

  const height = rng.range(1.55, 2.05);          // total figure height
  const hemRadius = rng.range(0.42, 0.62);       // footprint of the robe
  const shoulderR = hemRadius * rng.range(0.55, 0.78);
  const ringCount = rng.int(3, 5);               // stacked robe segments
  const tatCount = rng.int(9, 16);               // tatters at the hem
  const wisps = rng.int(2, 4);                   // trailing arm wisps
  const hue = rng.range(0.50, 0.62);             // cold blue to green
  const glowHue = rng.range(0.44, 0.56);
  const hoodLean = rng.range(-0.16, 0.16);
  const eyeGap = rng.range(0.055, 0.10);
  const eyeR = rng.range(0.016, 0.030);
  const shoulderDrop = rng.range(0.10, 0.20);

  const robeColor = rng.color({ hue: [hue - 0.02, hue + 0.02], sat: [0.18, 0.42], light: [0.10, 0.22] });
  const robeTrim = rng.color({ hue: [hue - 0.02, hue + 0.02], sat: [0.25, 0.50], light: [0.20, 0.34] });
  const glowColor = rng.color({ hue: [glowHue - 0.02, glowHue + 0.02], sat: [0.70, 1.0], light: [0.55, 0.70] });

  const robeMat = new THREE.MeshStandardMaterial({
    color: robeColor, roughness: rng.range(0.72, 0.96), metalness: 0.0,
    transparent: true, opacity: rng.range(0.80, 0.95),
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: robeTrim, roughness: 0.85, metalness: 0.05, side: THREE.DoubleSide,
    transparent: true, opacity: 0.9,
  });
  const voidMat = new THREE.MeshStandardMaterial({ color: 0x05060a, roughness: 1.0, metalness: 0.0 });
  const glowMat = new THREE.MeshBasicMaterial({ color: glowColor });
  const materials = [robeMat, trimMat, voidMat, glowMat];

  // ---- robe: stacked tapered segments, each a little narrower going up.
  const hemY = 0.0;
  const shoulderY = height * rng.range(0.60, 0.68);
  let prevR = hemRadius;
  for (let i = 0; i < ringCount; i++) {
    const t0 = i / ringCount;
    const t1 = (i + 1) / ringCount;
    const y0 = hemY + (shoulderY - hemY) * t0;
    const y1 = hemY + (shoulderY - hemY) * t1;
    const r0 = hemRadius + (shoulderR - hemRadius) * t0;
    const r1 = hemRadius + (shoulderR - hemRadius) * t1;
    const h = Math.max(0.02, y1 - y0);
    const geo = new THREE.CylinderGeometry(r1, r0, h, rng.int(9, 13), 1, true);
    const seg = new THREE.Mesh(geo, robeMat);
    seg.position.y = (y0 + y1) * 0.5;
    seg.rotation.y = rng.range(0, Math.PI * 2);
    root.add(seg);
    prevR = r1;
  }

  // ---- hood: cone over the shoulders, leaning a little, with a void disc inside.
  const hoodR = shoulderR * rng.range(0.78, 0.95);
  const hoodH = height * rng.range(0.24, 0.32);
  const hood = new THREE.Mesh(new THREE.ConeGeometry(hoodR, hoodH, rng.int(10, 14), 1, true), robeMat);
  hood.position.set(hoodLean * 0.12, shoulderY + hoodH * 0.46, 0);
  hood.rotation.z = hoodLean;
  hood.rotation.x = rng.range(-0.10, 0.06);
  root.add(hood);

  const voidDisc = new THREE.Mesh(new THREE.CircleGeometry(hoodR * rng.range(0.52, 0.68), 14), voidMat);
  voidDisc.position.set(hood.position.x + hoodLean * 0.06, shoulderY + hoodH * 0.34, hoodR * 0.52);
  voidDisc.rotation.x = -0.16;
  root.add(voidDisc);

  // ---- the cold light: two eyes inside the void, plus a faint halo.
  const eyeY = shaft(shoulderY, hoodH) + rng.range(-0.01, 0.03);
  for (let i = 0; i < 2; i++) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 8, 6), glowMat);
    eye.position.set(voidDisc.position.x + (i === 0 ? -eyeGap : eyeGap), eyeY, voidDisc.position.z + 0.012);
    root.add(eye);
  }
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(hoodR * 1.02, hoodR * rng.range(1.14, 1.30), 20),
    new THREE.MeshBasicMaterial({ color: glowColor, transparent: true, opacity: rng.range(0.05, 0.13), side: THREE.DoubleSide })
  );
  halo.position.copy(hood.position);
  halo.position.y += hoodH * 0.10;
  halo.rotation.x = Math.PI * 0.5;
  root.add(halo);
  materials.push(halo.material);

  // ---- tattered hem: thin blades hanging off the bottom ring.
  for (let i = 0; i < tatCount; i++) {
    const a = (i / tatCount) * Math.PI * 2 + rng.range(-0.12, 0.12);
    const len = rng.range(0.10, 0.30);
    const wide = rng.range(0.045, 0.10);
    const blade = new THREE.Mesh(new THREE.PlaneGeometry(wide, len), trimMat);
    blade.position.set(Math.cos(a) * hemRadius * 0.97, len * 0.42, Math.sin(a) * hemRadius * 0.97);
    blade.rotation.y = -a + Math.PI * 0.5;
    blade.rotation.z = rng.range(-0.22, 0.22);
    root.add(blade);
  }

  // ---- arm wisps: tapered shards drifting out from the shoulders.
  for (let i = 0; i < wisps; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const spread = rng.range(0.30, 0.72) + i * 0.08;
    const len = rng.range(0.34, 0.62);
    const wisp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, rng.range(0.05, 0.10), len, 6, 1, true),
      trimMat
    );
    wisp.position.set(
      side * (shoulderR * 0.92 + spread * 0.34),
      shoulderY - shoulderDrop - len * 0.30,
      rng.range(-0.16, 0.16)
    );
    wisp.rotation.z = side * (0.35 + spread * 0.55);
    wisp.rotation.x = rng.range(-0.25, 0.25);
    root.add(wisp);
  }

  // ---- remember per-seed values for the idle loop.
  root.userData.wraith = {
    lowY: shoulderY - shoulderDrop - 0.6,
    bob: rng.range(0.010, 0.022),
    sway: rng.range(0.010, 0.026),
    rate: rng.range(0.55, 1.15),
    phase: rng.range(0, Math.PI * 2),
    hood,
    hoodBaseZ: hood.rotation.z,
    haloOpacity: halo.material.opacity,
    seed,
  };

  return root;
}

// centre of the void disc, kept out of the main body so the eye pass stays short
function shaft(shoulderY, hoodH) {
  return shoulderY + hoodH * 0.30;
}

export function update(object, t) {
  const d = object.userData.wraith;
  if (!d) return;
  const s = Math.sin(t * d.rate + d.phase);
  object.position.y = d.bob * (0.55 + 0.45 * s);
  object.rotation.z = d.sway * s * 0.5;
  if (d.hood) d.hood.rotation.z = d.hoodBaseZ + d.sway * 0.6 * Math.sin(t * d.rate * 0.7 + d.phase);
}
