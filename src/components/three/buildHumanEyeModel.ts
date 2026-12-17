import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type EyeQualityTier = 'hd' | 'compact';

export interface HumanEyeRig {
  eyeGroup: THREE.Group;
  corneaMat: THREE.MeshPhysicalMaterial;
  scleraMat: THREE.MeshPhysicalMaterial;
  dispose: () => void;
}

export interface BuildEyeOptions {
  maxAnisotropy: number;
  tier: EyeQualityTier;
  isCancelled?: () => boolean;
}

function yieldToMain(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function orientedSphere(
  radius: number,
  widthSegments: number,
  heightSegments: number,
  thetaStart: number,
  thetaLength: number
): THREE.SphereGeometry {
  const geo = new THREE.SphereGeometry(
    radius,
    widthSegments,
    heightSegments,
    0,
    Math.PI * 2,
    thetaStart,
    thetaLength
  );
  geo.rotateX(Math.PI / 2);
  return geo;
}

export async function buildHumanEyeModelAsync({
  maxAnisotropy,
  tier,
  isCancelled,
}: BuildEyeOptions): Promise<HumanEyeRig | null> {
  const textures: THREE.Texture[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };

  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const disposePartial = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
  };

  const colorSize = tier === 'hd' ? 1024 : 512;
  const dataSize = tier === 'hd' ? 512 : 256;
  const scaleFactor = colorSize / 1024;
  const dataScale = dataSize / 512;
  const aniso = tier === 'hd' ? Math.min(maxAnisotropy, 8) : Math.min(maxAnisotropy, 4);

  const makeCanvasTex = (
    size: number,
    drawFn: (ctx: CanvasRenderingContext2D, s: number) => void,
    isData = false
  ): THREE.CanvasTexture => {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (ctx) {
      drawFn(ctx, size);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = isData ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    tex.anisotropy = aniso;
    tex.needsUpdate = true;
    textures.push(tex);
    return tex;
  };

  try {
    // 1. Sclera & Episcleral Vascular Texture + Micro-Bump
    const scleraTex = makeCanvasTex(colorSize, (ctx, s) => {
      const rand = mulberry32(1042);
      ctx.fillStyle = '#efe8df';
      ctx.fillRect(0, 0, s, s);
      const dabs = tier === 'hd' ? 1100 : 520;
      for (let i = 0; i < dabs; i++) {
        const x = rand() * s;
        const y = rand() * s;
        const r = (5 + rand() * 22) * scaleFactor;
        ctx.fillStyle =
          rand() > 0.5 ? 'rgba(218, 204, 188, 0.16)' : 'rgba(255, 250, 245, 0.12)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 110; i++) {
        let x = rand() * s;
        let y = rand() * s;
        let angle = rand() * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let j = 0; j < 18; j++) {
          angle += (rand() - 0.5) * 0.75;
          x += Math.cos(angle) * (12 + rand() * 16) * scaleFactor;
          y += Math.sin(angle) * (12 + rand() * 16) * scaleFactor;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(148, 34, 34, ${0.22 + rand() * 0.24})`;
        ctx.lineWidth = (0.8 + rand() * 1.4) * Math.max(scaleFactor, 0.65);
        ctx.stroke();
      }
    });

    await yieldToMain();
    if (isCancelled?.()) {
      disposePartial();
      return null;
    }

    const scleraBump = makeCanvasTex(
      dataSize,
      (ctx, s) => {
        const rand = mulberry32(2042);
        ctx.fillStyle = '#808080';
        ctx.fillRect(0, 0, s, s);
        const ticks = tier === 'hd' ? 1400 : 650;
        for (let i = 0; i < ticks; i++) {
          const x = rand() * s;
          const y = rand() * s;
          const w = (4 + rand() * 14) * dataScale;
          ctx.fillStyle =
            rand() > 0.5 ? 'rgba(210,210,210,0.09)' : 'rgba(50,50,50,0.09)';
          ctx.fillRect(x, y, w, 1.5);
        }
      },
      true
    );

    // 2. Iris Stroma Texture (radial muscle fibers, Fuchs' crypts, concentric furrows) + Relief Bump Map
    const irisTex = makeCanvasTex(colorSize, (ctx, s) => {
      const rand = mulberry32(3099);
      const cx = s / 2;
      const cy = s / 2;
      const r = s / 2;
      const grad = ctx.createRadialGradient(cx, cy, r * 0.24, cx, cy, r);
      grad.addColorStop(0.0, '#3d210d');
      grad.addColorStop(0.3, '#7d4a1e');
      grad.addColorStop(0.45, '#a46c33');
      grad.addColorStop(0.62, '#5a6d72');
      grad.addColorStop(0.86, '#36464d');
      grad.addColorStop(1.0, '#181e22');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, s, s);

      for (let k = 0; k < 5; k++) {
        const baseR = r * (0.6 + k * 0.068);
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const a = (i / 140) * Math.PI * 2;
          const rr =
            baseR + (Math.sin(a * 7 + k) * 3.5 + (rand() - 0.5) * 2.5) * scaleFactor;
          const px = cx + Math.cos(a) * rr;
          const py = cy + Math.sin(a) * rr;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(20, 26, 30, 0.26)';
        ctx.lineWidth = (2.0 + rand() * 1.5) * Math.max(scaleFactor, 0.65);
        ctx.stroke();
      }

      const fibers = tier === 'hd' ? 680 : 420;
      for (let i = 0; i < fibers; i++) {
        const a = (i / fibers) * Math.PI * 2 + (rand() - 0.5) * 0.01;
        const inner = r * (0.26 + rand() * 0.05);
        const outer = r * (0.88 + rand() * 0.1);
        const mid = (inner + outer) * 0.5;
        const wav = (rand() - 0.5) * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
        ctx.quadraticCurveTo(
          cx + Math.cos(a + wav) * mid,
          cy + Math.sin(a + wav) * mid,
          cx + Math.cos(a) * outer,
          cy + Math.sin(a) * outer
        );
        ctx.strokeStyle =
          rand() > 0.42
            ? `rgba(202, 154, 98, ${0.14 + rand() * 0.18})`
            : `rgba(32, 42, 46, ${0.18 + rand() * 0.22})`;
        ctx.lineWidth = (0.7 + rand() * 1.3) * Math.max(scaleFactor, 0.65);
        ctx.stroke();
      }

      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2 + (rand() - 0.5) * 0.12;
        const cr = r * (0.48 + (rand() - 0.5) * 0.08);
        ctx.save();
        ctx.translate(cx + Math.cos(a) * cr, cy + Math.sin(a) * cr);
        ctx.rotate(a);
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          (12 + rand() * 10) * scaleFactor,
          (4 + rand() * 4) * scaleFactor,
          0,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = 'rgba(24, 22, 20, 0.36)';
        ctx.fill();
        ctx.restore();
      }

      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const a = (i / 200) * Math.PI * 2;
        const rr =
          r *
          (0.46 +
            Math.sin(a * 14 + 0.5) * 0.022 +
            Math.cos(a * 23) * 0.012 +
            (rand() - 0.5) * 0.008);
        const px = cx + Math.cos(a) * rr;
        const py = cy + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = 'rgba(222, 174, 114, 0.48)';
      ctx.lineWidth = 2.6 * Math.max(scaleFactor, 0.65);
      ctx.stroke();
    });

    await yieldToMain();
    if (isCancelled?.()) {
      disposePartial();
      return null;
    }

    const irisBump = makeCanvasTex(
      dataSize,
      (ctx, s) => {
        const rand = mulberry32(4099);
        const cx = s / 2;
        const cy = s / 2;
        const r = s / 2;
        ctx.fillStyle = '#707070';
        ctx.fillRect(0, 0, s, s);
        for (let k = 0; k < 5; k++) {
          ctx.beginPath();
          ctx.arc(cx, cy, r * (0.6 + k * 0.068), 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(30,30,30,0.35)';
          ctx.lineWidth = 2.5 * Math.max(dataScale, 0.65);
          ctx.stroke();
        }
        const bumpLines = tier === 'hd' ? 480 : 300;
        for (let i = 0; i < bumpLines; i++) {
          const a = (i / bumpLines) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(a) * r * 0.26, cy + Math.sin(a) * r * 0.26);
          ctx.lineTo(cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96);
          ctx.strokeStyle =
            rand() > 0.5 ? 'rgba(240,240,240,0.32)' : 'rgba(20,20,20,0.32)';
          ctx.lineWidth = 1.2 * Math.max(dataScale, 0.65);
          ctx.stroke();
        }
      },
      true
    );

    // 3. Biological Retina & Muscle Striation Textures
    const retinaTex = makeCanvasTex(colorSize, (ctx, s) => {
      const rand = mulberry32(5501);
      ctx.fillStyle = '#9c3620';
      ctx.fillRect(0, 0, s, s);
      const blotches = tier === 'hd' ? 1050 : 520;
      for (let i = 0; i < blotches; i++) {
        const x = rand() * s;
        const y = rand() * s;
        const rad = (5 + rand() * 20) * scaleFactor;
        ctx.fillStyle =
          rand() > 0.5 ? 'rgba(130, 38, 22, 0.16)' : 'rgba(182, 74, 42, 0.14)';
        ctx.beginPath();
        ctx.arc(x, y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    const muscleTex = makeCanvasTex(dataSize, (ctx, s) => {
      const rand = mulberry32(6611);
      ctx.fillStyle = '#7a2528';
      ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 3) {
        ctx.fillStyle =
          rand() > 0.5 ? 'rgba(155, 58, 58, 0.22)' : 'rgba(62, 16, 18, 0.25)';
        ctx.fillRect(0, y, s, 1.5);
      }
    });

    await yieldToMain();
    if (isCancelled?.()) {
      disposePartial();
      return null;
    }

    // Adaptive mesh subdivisions preserving exact silhouettes and anatomical forms
    const seg =
      tier === 'hd'
        ? {
            corneaW: 56,
            corneaH: 36,
            scleraW: 64,
            scleraH: 48,
            conjW: 48,
            conjH: 28,
            irisLathe: 84,
            limbusTubular: 64,
            lensW: 48,
            lensH: 32,
            choroidW: 56,
            choroidH: 40,
            vesselSeg: 20,
            muscleSeg: 24,
          }
        : {
            corneaW: 44,
            corneaH: 28,
            scleraW: 52,
            scleraH: 36,
            conjW: 36,
            conjH: 22,
            irisLathe: 64,
            limbusTubular: 48,
            lensW: 38,
            lensH: 24,
            choroidW: 44,
            choroidH: 32,
            vesselSeg: 14,
            muscleSeg: 18,
          };

    const eyeRoot = new THREE.Group();
    eyeRoot.name = 'HumanEye_Assembly';

    // 1. Cornea (physically accurate wet refractive dome)
    const corneaMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.24,
        roughness: 0.02,
        metalness: 0.0,
        ior: 1.376,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        reflectivity: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const corneaMesh = new THREE.Mesh(
      trackGeo(orientedSphere(0.78, seg.corneaW, seg.corneaH, 0, 0.84)),
      corneaMat
    );
    corneaMesh.name = 'Cornea';
    corneaMesh.position.z = 0.54;
    corneaMesh.renderOrder = 5;
    eyeRoot.add(corneaMesh);

    // 2. Corneoscleral Limbus
    const limbusMesh = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.585, 0.026, 20, seg.limbusTubular)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xd8cfc4,
          roughness: 0.3,
          transparent: true,
          opacity: 0.85,
        })
      )
    );
    limbusMesh.name = 'Corneoscleral_Limbus';
    limbusMesh.position.z = 1.042;
    eyeRoot.add(limbusMesh);

    // 3. Sclera
    const scleraMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        map: scleraTex,
        bumpMap: scleraBump,
        bumpScale: 0.022,
        color: 0xf4ede4,
        roughness: 0.38,
        clearcoat: 0.25,
        clearcoatRoughness: 0.24,
        transparent: true,
        opacity: 1.0,
        side: THREE.DoubleSide,
      })
    );
    const scleraMesh = new THREE.Mesh(
      trackGeo(orientedSphere(1.2, seg.scleraW, seg.scleraH, 0.51, Math.PI - 0.65)),
      scleraMat
    );
    scleraMesh.name = 'Sclera';
    scleraMesh.castShadow = true;
    scleraMesh.receiveShadow = true;
    eyeRoot.add(scleraMesh);

    // 4. Conjunctiva
    const conjMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: scleraTex,
        color: 0xf3d1cd,
        roughness: 0.14,
        transparent: true,
        opacity: 0.36,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    const conjMesh = new THREE.Mesh(
      trackGeo(orientedSphere(1.206, seg.conjW, seg.conjH, 0.53, 0.85)),
      conjMat
    );
    conjMesh.name = 'Conjunctiva';
    conjMesh.renderOrder = 4;
    eyeRoot.add(conjMesh);

    // 5. Iris (3D curved conical stroma with real anatomical thickness & collarette relief)
    const irisProfile = [
      new THREE.Vector2(0.184, 0.014),
      new THREE.Vector2(0.265, 0.024),
      new THREE.Vector2(0.41, 0.01),
      new THREE.Vector2(0.58, -0.022),
      new THREE.Vector2(0.58, -0.052),
      new THREE.Vector2(0.41, -0.022),
      new THREE.Vector2(0.184, -0.014),
      new THREE.Vector2(0.184, 0.014),
    ];
    const irisGeo = trackGeo(new THREE.LatheGeometry(irisProfile, seg.irisLathe));
    irisGeo.rotateX(Math.PI / 2);
    const iPos = irisGeo.attributes.position;
    const iUv = irisGeo.attributes.uv;
    for (let i = 0; i < iPos.count; i++) {
      iUv.setXY(i, iPos.getX(i) / 1.16 + 0.5, iPos.getY(i) / 1.16 + 0.5);
    }
    const irisMesh = new THREE.Mesh(
      irisGeo,
      trackMat(
        new THREE.MeshStandardMaterial({
          map: irisTex,
          bumpMap: irisBump,
          bumpScale: 0.022,
          roughness: 0.58,
          metalness: 0.02,
          side: THREE.DoubleSide,
        })
      )
    );
    irisMesh.name = 'Iris';
    irisMesh.position.z = 0.78;
    irisMesh.castShadow = true;
    irisMesh.receiveShadow = true;
    eyeRoot.add(irisMesh);

    // 6. Pupil (true 3D central opening with beveled pupillary ruff)
    const pupilProfile = [
      new THREE.Vector2(0.186, 0.015),
      new THREE.Vector2(0.174, 0.008),
      new THREE.Vector2(0.172, -0.01),
      new THREE.Vector2(0.186, -0.016),
      new THREE.Vector2(0.186, 0.015),
    ];
    const pupilGeo = trackGeo(new THREE.LatheGeometry(pupilProfile, seg.irisLathe));
    pupilGeo.rotateX(Math.PI / 2);
    const pupilMesh = new THREE.Mesh(
      pupilGeo,
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x050507,
          bumpMap: irisBump,
          bumpScale: 0.008,
          roughness: 0.78,
          metalness: 0.04,
          side: THREE.DoubleSide,
        })
      )
    );
    pupilMesh.name = 'Pupil';
    pupilMesh.position.z = 0.78;
    eyeRoot.add(pupilMesh);

    // 7. Anterior & Posterior Chambers (lightweight transparent aqueous humor — identical at 3% opacity without heavy PBR shader)
    const chamberMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.03,
        depthWrite: false,
      })
    );
    const antChMesh = new THREE.Mesh(
      trackGeo(orientedSphere(0.72, 24, 16, 0, 0.72)),
      chamberMat
    );
    antChMesh.name = 'Anterior_Chamber';
    antChMesh.position.z = 0.55;
    antChMesh.renderOrder = 3;
    eyeRoot.add(antChMesh);

    const postChGeo = trackGeo(
      new THREE.CylinderGeometry(0.55, 0.5, 0.08, 32, 1, true)
    );
    postChGeo.rotateX(Math.PI / 2);
    const postChMesh = new THREE.Mesh(postChGeo, chamberMat);
    postChMesh.name = 'Posterior_Chamber';
    postChMesh.position.z = 0.72;
    postChMesh.renderOrder = 2;
    eyeRoot.add(postChMesh);

    // 8. Crystalline Lens (natural clear-to-warm biological refraction)
    const lensGeo = trackGeo(new THREE.SphereGeometry(0.44, seg.lensW, seg.lensH));
    lensGeo.scale(1.0, 1.0, 0.46);
    const lensMesh = new THREE.Mesh(
      lensGeo,
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xfbf8f2,
          transparent: true,
          opacity: 0.42,
          roughness: 0.04,
          ior: 1.406,
          clearcoat: 0.9,
          clearcoatRoughness: 0.04,
          depthWrite: false,
        })
      )
    );
    lensMesh.name = 'Crystalline_Lens';
    lensMesh.position.z = 0.5;
    lensMesh.renderOrder = 2;
    eyeRoot.add(lensMesh);

    // 9. Ciliary Body & Muscle
    const cbMesh = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.62, 0.075, 18, seg.limbusTubular)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x4d1a1c, roughness: 0.65 }))
    );
    cbMesh.name = 'Ciliary_Body';
    cbMesh.position.z = 0.58;
    const cmMesh = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.66, 0.045, 16, seg.limbusTubular)),
      trackMat(new THREE.MeshStandardMaterial({ color: 0x6b282a, roughness: 0.6 }))
    );
    cmMesh.name = 'Ciliary_Muscle';
    cmMesh.position.z = 0.56;
    eyeRoot.add(cbMesh, cmMesh);

    // 10. Zonular Fibers (60 collagenous suspensory ligaments merged into 1 draw call)
    const zonuleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe8e2d8,
        transparent: true,
        opacity: 0.55,
        roughness: 0.35,
      })
    );
    const zonulePartGeos: THREE.BufferGeometry[] = [];
    const pStart = new THREE.Vector3();
    const pEnd = new THREE.Vector3();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const cosA = Math.cos(a);
      const sinA = Math.sin(a);
      pStart.set(cosA * 0.43, sinA * 0.43, 0.5);
      pEnd.set(cosA * 0.58, sinA * 0.58, 0.56);
      const curve = new THREE.LineCurve3(pStart.clone(), pEnd.clone());
      zonulePartGeos.push(new THREE.TubeGeometry(curve, 1, 0.0035, 4, false));
    }
    const mergedZonules = mergeGeometries(zonulePartGeos, false);
    zonulePartGeos.forEach((g) => g.dispose());
    if (mergedZonules) {
      const zonuleMesh = new THREE.Mesh(trackGeo(mergedZonules), zonuleMat);
      zonuleMesh.name = 'Zonular_Fibers';
      eyeRoot.add(zonuleMesh);
    }

    // 11. Vitreous Body
    const vitMesh = new THREE.Mesh(
      trackGeo(orientedSphere(1.06, 30, 22, 0.55, Math.PI - 0.68)),
      trackMat(
        new THREE.MeshBasicMaterial({
          color: 0xfdfbf7,
          transparent: true,
          opacity: 0.04,
          depthWrite: false,
        })
      )
    );
    vitMesh.name = 'Vitreous_Body';
    vitMesh.renderOrder = 1;
    eyeRoot.add(vitMesh);

    // 12. Choroid
    const choroidMesh = new THREE.Mesh(
      trackGeo(orientedSphere(1.135, seg.choroidW, seg.choroidH, 0.52, Math.PI - 0.66)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: retinaTex,
          color: 0x3a1014,
          roughness: 0.68,
          side: THREE.DoubleSide,
        })
      )
    );
    choroidMesh.name = 'Choroid';
    eyeRoot.add(choroidMesh);

    // 13. Retina
    const retinaMesh = new THREE.Mesh(
      trackGeo(orientedSphere(1.095, seg.choroidW, seg.choroidH, 0.55, Math.PI - 0.69)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: retinaTex,
          bumpMap: scleraBump,
          bumpScale: 0.005,
          color: 0xb54428,
          roughness: 0.52,
          side: THREE.DoubleSide,
        })
      )
    );
    retinaMesh.name = 'Retina';
    retinaMesh.receiveShadow = true;
    eyeRoot.add(retinaMesh);

    // 14. Macula & Fovea Centralis
    const macMesh = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.16, 32)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xc27629,
          roughness: 0.55,
          side: THREE.DoubleSide,
        })
      )
    );
    macMesh.name = 'Macula';
    macMesh.position.set(0, 0, -1.082);
    const fovMesh = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.052, 24)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x7a3316,
          roughness: 0.45,
          side: THREE.DoubleSide,
        })
      )
    );
    fovMesh.name = 'Fovea_Centralis';
    fovMesh.position.set(0, 0, -1.078);
    eyeRoot.add(macMesh, fovMesh);

    // 15. Optic Disc & Optic Nerve
    const opticDiscMesh = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(0.095, 28)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xebc2a4,
          roughness: 0.48,
          side: THREE.DoubleSide,
        })
      )
    );
    opticDiscMesh.name = 'Optic_Disc';
    opticDiscMesh.position.set(-0.28, 0.03, -1.045);
    opticDiscMesh.lookAt(0, 0, 0);
    eyeRoot.add(opticDiscMesh);

    const onCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.28, 0.03, -1.05),
      new THREE.Vector3(-0.34, 0.02, -1.45),
      new THREE.Vector3(-0.46, 0, -1.95),
      new THREE.Vector3(-0.58, -0.02, -2.45),
    ]);
    const onMesh = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(onCurve, seg.muscleSeg, 0.14, 18, false)),
      trackMat(
        new THREE.MeshStandardMaterial({
          map: scleraTex,
          bumpMap: scleraBump,
          bumpScale: 0.006,
          color: 0xdfd0be,
          roughness: 0.58,
        })
      )
    );
    onMesh.name = 'Optic_Nerve';
    eyeRoot.add(onMesh);

    // 16. Retinal Blood Vessels (merged into 2 batched meshes: arteries + veins)
    const artMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0xb01b1b, roughness: 0.28 })
    );
    const veinMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x5c1116, roughness: 0.32 })
    );
    const vesselPaths: Array<{
      pts: [number, number, number][];
      kind: 'art' | 'vein';
      r: number;
    }> = [
      {
        pts: [
          [-0.28, 0.03, -1.04],
          [-0.18, 0.25, -1.03],
          [0.05, 0.34, -1.01],
          [0.35, 0.28, -0.97],
          [0.58, 0.16, -0.87],
        ],
        kind: 'art',
        r: 0.011,
      },
      {
        pts: [
          [-0.28, 0.03, -1.04],
          [-0.16, -0.22, -1.04],
          [0.08, -0.32, -1.01],
          [0.38, -0.25, -0.96],
          [0.6, -0.14, -0.86],
        ],
        kind: 'vein',
        r: 0.013,
      },
      {
        pts: [
          [-0.28, 0.03, -1.04],
          [-0.45, 0.24, -0.94],
          [-0.66, 0.38, -0.78],
        ],
        kind: 'art',
        r: 0.01,
      },
      {
        pts: [
          [-0.28, 0.03, -1.04],
          [-0.46, -0.22, -0.94],
          [-0.68, -0.36, -0.76],
        ],
        kind: 'vein',
        r: 0.012,
      },
      {
        pts: [
          [0.05, 0.34, -1.01],
          [0.08, 0.16, -1.06],
        ],
        kind: 'art',
        r: 0.0055,
      },
      {
        pts: [
          [0.08, -0.32, -1.01],
          [0.06, -0.15, -1.06],
        ],
        kind: 'vein',
        r: 0.0065,
      },
      {
        pts: [
          [-0.18, 0.25, -1.03],
          [-0.26, 0.44, -0.95],
        ],
        kind: 'art',
        r: 0.006,
      },
      {
        pts: [
          [-0.16, -0.22, -1.04],
          [-0.24, -0.42, -0.95],
        ],
        kind: 'vein',
        r: 0.007,
      },
    ];
    const artGeos: THREE.BufferGeometry[] = [];
    const veinGeos: THREE.BufferGeometry[] = [];
    vesselPaths.forEach((vp) => {
      const curve = new THREE.CatmullRomCurve3(
        vp.pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))
      );
      const geo = new THREE.TubeGeometry(curve, seg.vesselSeg, vp.r, 7, false);
      if (vp.kind === 'art') artGeos.push(geo);
      else veinGeos.push(geo);
    });
    const mergedArt = mergeGeometries(artGeos, false);
    const mergedVein = mergeGeometries(veinGeos, false);
    artGeos.forEach((g) => g.dispose());
    veinGeos.forEach((g) => g.dispose());
    if (mergedArt) {
      const artMesh = new THREE.Mesh(trackGeo(mergedArt), artMat);
      artMesh.name = 'Retinal_Arteries';
      eyeRoot.add(artMesh);
    }
    if (mergedVein) {
      const veinMesh = new THREE.Mesh(trackGeo(mergedVein), veinMat);
      veinMesh.name = 'Retinal_Veins';
      eyeRoot.add(veinMesh);
    }

    // 17. Extraocular Muscles (4 striated rectus muscles merged into 1 draw call)
    const muscleMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: muscleTex,
        bumpMap: scleraBump,
        bumpScale: 0.015,
        color: 0x852b2e,
        roughness: 0.56,
      })
    );
    const musclePaths: [number, number, number][][] = [
      [
        [0, 1.09, 0.58],
        [0, 1.26, 0.05],
        [0, 1.18, -0.85],
        [-0.25, 0.55, -1.95],
      ],
      [
        [0, -1.09, 0.58],
        [0, -1.26, 0.05],
        [0, -1.18, -0.85],
        [-0.25, -0.55, -1.95],
      ],
      [
        [-1.09, 0, 0.58],
        [-1.26, 0, 0.05],
        [-1.18, 0, -0.85],
        [-0.65, 0, -1.95],
      ],
      [
        [1.09, 0, 0.58],
        [1.26, 0, 0.05],
        [1.18, 0, -0.85],
        [0.45, 0, -1.95],
      ],
    ];
    const musclePartGeos: THREE.BufferGeometry[] = [];
    musclePaths.forEach((pts) => {
      const curve = new THREE.CatmullRomCurve3(
        pts.map(([x, y, z]) => new THREE.Vector3(x, y, z))
      );
      const geo = new THREE.TubeGeometry(curve, seg.muscleSeg, 0.075, 10, false);
      geo.scale(1.0, 0.55, 1.0);
      musclePartGeos.push(geo);
    });
    const mergedMuscles = mergeGeometries(musclePartGeos, false);
    musclePartGeos.forEach((g) => g.dispose());
    if (mergedMuscles) {
      const muscleMesh = new THREE.Mesh(trackGeo(mergedMuscles), muscleMat);
      muscleMesh.name = 'Extraocular_Muscles';
      muscleMesh.castShadow = true;
      eyeRoot.add(muscleMesh);
    }

    if (isCancelled?.()) {
      disposePartial();
      return null;
    }

    return {
      eyeGroup: eyeRoot,
      corneaMat,
      scleraMat,
      dispose: disposePartial,
    };
  } catch (err) {
    disposePartial();
    throw err;
  }
}
