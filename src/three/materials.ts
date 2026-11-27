import * as THREE from "three";

// As superfícies usam imagens locais e texturas geradas em canvas.
// As caixas usam UV em metros (ver kit.tsx), então "repeat" define quantos
// metros cada textura cobre: repeat 0.5 = a textura ocupa 2 m.

function canvasTexture(
  size: number,
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  repeat: [number, number] = [1, 1],
) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D indisponível.");
  draw(ctx, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat[0], repeat[1]);
  texture.anisotropy = 8;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function woodPlanks(base: [number, number, number], seed: number) {
  return (ctx: CanvasRenderingContext2D, size: number) => {
    const random = seeded(seed);
    const rows = 8;
    const plank = size / rows;
    for (let row = 0; row < rows; row += 1) {
      let x = -random() * size * 0.5;
      while (x < size) {
        const length = size * (0.45 + random() * 0.4);
        const shade = (random() - 0.5) * 16;
        ctx.fillStyle = `hsl(${base[0] + shade * 0.2} ${base[1]}% ${base[2] + shade * 0.35}%)`;
        ctx.fillRect(x, row * plank, length, plank);
        for (let grain = 0; grain < 14; grain += 1) {
          ctx.strokeStyle = `hsla(${base[0]} ${base[1]}% ${base[2] - 12}% / ${0.05 + random() * 0.08})`;
          ctx.lineWidth = 1 + random() * 1.5;
          const y = row * plank + random() * plank;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.bezierCurveTo(x + length * 0.3, y + 3, x + length * 0.6, y - 3, x + length, y);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(40,25,15,0.35)";
        ctx.fillRect(x, row * plank, 2, plank);
        x += length;
      }
      ctx.fillStyle = "rgba(40,25,15,0.3)";
      ctx.fillRect(0, row * plank, size, 1.5);
    }
  };
}

function marble(base: string, vein: string, seed: number) {
  return (ctx: CanvasRenderingContext2D, size: number) => {
    const random = seeded(seed);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    for (let index = 0; index < 22; index += 1) {
      ctx.strokeStyle = vein;
      ctx.globalAlpha = 0.08 + random() * 0.22;
      ctx.lineWidth = 0.6 + random() * 2.4;
      ctx.beginPath();
      let x = random() * size;
      let y = 0;
      ctx.moveTo(x, y);
      while (y < size) {
        x += (random() - 0.45) * 40;
        y += 10 + random() * 30;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

function tiles(base: string, joint: string, count: number) {
  return (ctx: CanvasRenderingContext2D, size: number) => {
    const step = size / count;
    const random = seeded(7);
    for (let row = 0; row < count; row += 1) {
      for (let col = 0; col < count; col += 1) {
        ctx.fillStyle = base;
        ctx.fillRect(col * step, row * step, step, step);
        ctx.fillStyle = `rgba(255,255,255,${random() * 0.05})`;
        ctx.fillRect(col * step, row * step, step, step);
      }
    }
    ctx.strokeStyle = joint;
    ctx.lineWidth = 2;
    for (let index = 0; index <= count; index += 1) {
      ctx.beginPath();
      ctx.moveTo(index * step, 0);
      ctx.lineTo(index * step, size);
      ctx.moveTo(0, index * step);
      ctx.lineTo(size, index * step);
      ctx.stroke();
    }
  };
}

function slats(base: string, gap: string, count: number) {
  return (ctx: CanvasRenderingContext2D, size: number) => {
    const step = size / count;
    ctx.fillStyle = gap;
    ctx.fillRect(0, 0, size, size);
    for (let index = 0; index < count; index += 1) {
      ctx.fillStyle = base;
      ctx.fillRect(index * step + step * 0.18, 0, step * 0.64, size);
    }
  };
}

function rug(base: string, border: string) {
  return (ctx: CanvasRenderingContext2D, size: number) => {
    const random = seeded(11);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, size, size);
    for (let index = 0; index < 9000; index += 1) {
      ctx.fillStyle = `rgba(0,0,0,${random() * 0.05})`;
      ctx.fillRect(random() * size, random() * size, 2, 2);
    }
    ctx.strokeStyle = border;
    ctx.lineWidth = size * 0.02;
    ctx.strokeRect(size * 0.05, size * 0.05, size * 0.9, size * 0.9);
  };
}

function cityWindows(seed: number) {
  return (ctx: CanvasRenderingContext2D, size: number) => {
    const random = seeded(seed);
    ctx.fillStyle = "#0b0d12";
    ctx.fillRect(0, 0, size, size);
    const cols = 16;
    const rows = 32;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        if (random() > 0.42) continue;
        const warm = random() > 0.25;
        ctx.fillStyle = warm
          ? `hsl(${32 + random() * 10} 80% ${45 + random() * 25}%)`
          : `hsl(205 40% ${55 + random() * 20}%)`;
        ctx.fillRect(col * (size / cols) + 3, row * (size / rows) + 3, size / cols - 6, size / rows - 6);
      }
    }
  };
}

let cache: ReturnType<typeof build> | null = null;

export function palette() {
  if (!cache) cache = build();
  return cache;
}

function build() {
  const oak = canvasTexture(1024, woodPlanks([33, 42, 62], 3), [0.5, 0.5]);
  const loader = new THREE.TextureLoader();
  function surface(name: string, repeat: number, color = true) {
    const map = loader.load(`/estudos/materiais/${name}.webp`);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.setScalar(repeat);
    map.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    map.anisotropy = 4;
    return map;
  }
  const walnut = surface("nogueira", 0.85);
  const veneer = surface("carvalho", 0.8);
  const weave = surface("tecido", 3, false);
  const marbleWhite = surface("pedra", 0.45);
  const travertine = canvasTexture(1024, marble("#ddd0bb", "#a89880", 21), [0.25, 0.25]);
  const bathTiles = canvasTexture(512, tiles("#d8d2c8", "#b9b1a5", 6), [0.5, 0.5]);
  const garageFloor = canvasTexture(512, tiles("#b3b0aa", "#96938d", 4), [0.3, 0.3]);
  const woodSlats = canvasTexture(512, slats("#9a6a3f", "#3a2617", 12), [0.8, 1]);
  const rugLinen = canvasTexture(512, rug("#ddd3c2", "#c7b9a2"));
  const rugGrey = canvasTexture(512, rug("#8f8a83", "#77726b"));
  const city = [1, 2, 3].map((seed) => canvasTexture(256, cityWindows(seed)));

  const std = (params: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(params);
  const glow = (color: string, intensity: number) =>
    new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: false });

  return {
    floorOak: std({ map: oak, roughness: 0.42 }),
    walnut: std({ map: walnut, roughness: 0.5 }),
    oak: std({ color: "#b8875a", roughness: 0.55 }),
    oakLight: std({ map: veneer, roughness: 0.48 }),
    paint: std({ color: "#ece6dc", roughness: 0.92 }),
    paintWarm: std({ color: "#e4d9c8", roughness: 0.9 }),
    ceiling: std({ color: "#f1ece4", roughness: 0.95 }),
    wallDark: std({ color: "#3b3833", roughness: 0.8 }),
    cabinetDark: std({ color: "#4a4743", roughness: 0.55 }),
    marble: std({ map: marbleWhite, roughness: 0.18 }),
    travertine: std({ map: travertine, roughness: 0.55 }),
    stone: std({ color: "#e6dac6", roughness: 0.6 }),
    stoneWarm: std({ color: "#d9c8ad", roughness: 0.55 }),
    plaza: std({ map: travertine, color: "#a89b88", roughness: 0.14, metalness: 0.1 }),
    asphalt: std({ color: "#1c1c1e", roughness: 0.35, metalness: 0.2 }),
    bathTiles: std({ map: bathTiles, roughness: 0.3 }),
    garageFloor: std({ map: garageFloor, roughness: 0.22, metalness: 0.05 }),
    slats: std({ map: woodSlats, roughness: 0.55 }),
    linen: std({ color: "#e8e1d4", roughness: 0.98 }),
    linenWarm: std({ color: "#d9cdb8", normalMap: weave, normalScale: new THREE.Vector2(0.24, 0.24), roughness: 0.91 }),
    sage: std({ color: "#7f8c6a", roughness: 0.95 }),
    dusty: std({ color: "#9fb0bf", roughness: 0.95 }),
    terracotta: std({ color: "#b98a6e", roughness: 0.95 }),
    leather: std({ color: "#9a5b31", roughness: 0.5 }),
    rug: std({ map: rugLinen, roughness: 1 }),
    rugGrey: std({ map: rugGrey, roughness: 1 }),
    gold: std({ color: "#c9a45c", roughness: 0.28, metalness: 1 }),
    brass: std({ color: "#b58a4c", roughness: 0.35, metalness: 1 }),
    chrome: std({ color: "#d9dde2", roughness: 0.12, metalness: 1 }),
    steel: std({ color: "#9da1a6", roughness: 0.3, metalness: 0.9 }),
    blackMatte: std({ color: "#151515", roughness: 0.6 }),
    screen: std({ color: "#050608", roughness: 0.12, metalness: 0.5 }),
    porcelain: std({ color: "#f6f4ef", roughness: 0.15 }),
    mirror: std({ color: "#dfe5ea", roughness: 0.08, metalness: 0.55, envMapIntensity: 1.6 }),
    plant: std({ color: "#3f5f33", roughness: 0.8, side: THREE.DoubleSide }),
    plantLight: std({ color: "#5c7d45", roughness: 0.8, side: THREE.DoubleSide }),
    pot: std({ color: "#2b2926", roughness: 0.7 }),
    potLight: std({ color: "#cfc6b8", roughness: 0.8 }),
    trunk: std({ color: "#7a6550", roughness: 0.95 }),
    frond: std({ color: "#3d5a2c", roughness: 0.7, side: THREE.DoubleSide }),
    curtain: new THREE.MeshStandardMaterial({
      color: "#f2ece2",
      roughness: 1,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#a9bcc6",
      roughness: 0.04,
      transparent: true,
      opacity: 0.16,
      envMapIntensity: 1.6,
      depthWrite: false,
    }),
    glassTower: std({ color: "#1d2733", roughness: 0.06, metalness: 0.9, envMapIntensity: 1.5 }),
    railing: new THREE.MeshPhysicalMaterial({
      color: "#b8c6cc",
      roughness: 0.05,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
    }),
    carSilver: new THREE.MeshPhysicalMaterial({ color: "#b9bcc0", metalness: 0.85, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.06 }),
    carBlack: new THREE.MeshPhysicalMaterial({ color: "#0e0f11", metalness: 0.6, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.04 }),
    carPearl: new THREE.MeshPhysicalMaterial({ color: "#eeebe4", metalness: 0.25, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.05 }),
    carGlass: std({ color: "#06080b", roughness: 0.04, metalness: 0.9 }),
    tyre: std({ color: "#161616", roughness: 0.85 }),
    ledGold: glow("#ffc978", 3.4),
    ledWarm: glow("#ffe0b0", 2.6),
    ledWhite: glow("#f6f2ea", 2.4),
    ledRed: glow("#ff2a1a", 2.4),
    lampShade: glow("#ffdcaa", 1.6),
    windowLit: new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }),
    lobbyGlow: glow("#ffcf96", 1.4),
    city,
  };
}

export type Palette = ReturnType<typeof palette>;
