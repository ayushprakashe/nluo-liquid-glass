// BookScene.js — Three.js interactive 3D treatise row (Folio-inspired for NLUO)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { TREATISE_VOLUMES } from '../data/nluoData.js';

const BOOK_W = 0.22;   // spine thickness
const BOOK_H = 1.52;   // height
const BOOK_D = 1.04;   // cover depth
const GAP = 0.14;

export class BookScene {
  constructor(canvas, onSelectVolume, onOpenVolume) {
    this.canvas = canvas;
    this.onSelectVolume = onSelectVolume;
    this.onOpenVolume = onOpenVolume;
    this.books = [];
    this.states = TREATISE_VOLUMES.map(() => ({
      y: -3.2,
      z: 0,
      rotY: 0,
      rotX: 0,
    }));
    this.pointer = new THREE.Vector2(99, 99);
    this.hasPointer = false;
    this.hoveredIndex = -1;
    this.selectedIndex = 1; // VOL. II Satye Sthito Dharmah
    this.idleTime = 0;
    this.visible = true;
    this.animationId = null;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    this._init();
  }

  _makeSpineTexture(book) {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 768;
    const ctx = c.getContext('2d');

    ctx.fillStyle = book.spine;
    ctx.fillRect(0, 0, c.width, c.height);

    const grad = ctx.createLinearGradient(0, 0, c.width, 0);
    grad.addColorStop(0, 'rgba(0,0,0,0.28)');
    grad.addColorStop(0.25, 'rgba(255,255,255,0.08)');
    grad.addColorStop(0.75, 'rgba(255,255,255,0.02)');
    grad.addColorStop(1, 'rgba(0,0,0,0.32)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = book.accent;
    ctx.fillRect(14, 42, c.width - 28, 3);
    ctx.fillRect(14, 52, c.width - 28, 1.5);
    ctx.fillRect(14, c.height - 54, c.width - 28, 1.5);
    ctx.fillRect(14, c.height - 44, c.width - 28, 3);

    ctx.fillStyle = book.accent;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(book.code, c.width / 2, 92);

    ctx.save();
    ctx.translate(c.width / 2, c.height / 2 + 12);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#f6f3ec';
    ctx.font = '600 28px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(book.title, 0, 0, 500);
    ctx.restore();

    ctx.fillStyle = 'rgba(246,243,236,0.72)';
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NLUO', c.width / 2, c.height - 76);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  _makeCoverTexture(book) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 768;
    const ctx = c.getContext('2d');

    ctx.fillStyle = book.spine;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = book.accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 40, c.width - 72, c.height - 80);
    ctx.lineWidth = 1;
    ctx.strokeRect(46, 50, c.width - 92, c.height - 100);

    ctx.fillStyle = book.accent;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${book.code}  ·  ${book.category.toUpperCase()}`, c.width / 2, 118);

    ctx.fillStyle = '#f6f3ec';
    ctx.font = '500 44px Georgia, "Times New Roman", serif';
    const words = book.title.split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      const next = current ? `${current} ${w}` : w;
      if (ctx.measureText(next).width > c.width - 140) {
        lines.push(current);
        current = w;
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);

    const startY = 310 - ((lines.length - 1) * 52) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, c.width / 2, startY + idx * 54);
    });

    ctx.fillStyle = book.accent;
    ctx.fillRect(c.width / 2 - 48, startY + lines.length * 54 + 16, 96, 2);

    ctx.fillStyle = 'rgba(246,243,236,0.78)';
    ctx.font = 'italic 22px Georgia, "Times New Roman", serif';
    ctx.fillText(book.subtitle, c.width / 2, startY + lines.length * 54 + 62, c.width - 120);

    ctx.fillStyle = 'rgba(246,243,236,0.5)';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText('NATIONAL LAW UNIVERSITY ODISHA', c.width / 2, c.height - 84);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  _makePageEdgeTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#efe8d8';
    ctx.fillRect(0, 0, c.width, c.height);
    for (let x = 0; x < c.width; x += 3) {
      ctx.fillStyle = x % 6 === 0 ? 'rgba(90,78,56,0.10)' : 'rgba(255,255,255,0.14)';
      ctx.fillRect(x, 0, 1, c.height);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _init() {
    const W = this.canvas.clientWidth || 640;
    const H = this.canvas.clientHeight || 680;

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      console.warn('WebGL unavailable:', e);
      return;
    }

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(W, H, false);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.02;

    this.scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(room, 0.04).texture;
    room.dispose?.();
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(25, W / H, 0.1, 60);
    this._updateCameraFraming(W, H);

    const ambient = new THREE.AmbientLight(0xfff9f0, 0.65);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight(0xfff4e4, 1.45);
    key.position.set(4, 6, 5);
    this.scene.add(key);

    const rim = new THREE.DirectionalLight(0xd9e4f5, 0.55);
    rim.position.set(-4, 3, -2);
    this.scene.add(rim);

    this.shelf = new THREE.Group();
    this.shelf.rotation.y = -0.32;
    this.shelf.rotation.x = 0.05;
    this.shelf.position.set(0.18, 0.05, 0);
    this.scene.add(this.shelf);

    const pageTex = this._makePageEdgeTexture();
    const totalW = TREATISE_VOLUMES.length * (BOOK_W + GAP) - GAP;
    const startX = -totalW / 2 + BOOK_W / 2;

    const geo = new THREE.BoxGeometry(BOOK_W, BOOK_H, BOOK_D);

    TREATISE_VOLUMES.forEach((book, i) => {
      const spineTex = this._makeSpineTexture(book);
      const coverTex = this._makeCoverTexture(book);

      const mats = [
        new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.68, metalness: 0.06 }),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(book.spine).multiplyScalar(0.75), roughness: 0.72 }),
        new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.9 }),
        new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.62, metalness: 0.08 }),
        new THREE.MeshStandardMaterial({ map: pageTex, roughness: 0.88 }),
      ];

      const mesh = new THREE.Mesh(geo, mats);
      mesh.userData.index = i;
      mesh.position.x = startX + i * (BOOK_W + GAP);
      mesh.position.y = this.reducedMotion ? 0 : -3.2;
      mesh.position.z = (i - TREATISE_VOLUMES.length / 2) * -0.02;
      this.shelf.add(mesh);
      this.books.push(mesh);

      if (this.reducedMotion) {
        this.states[i].y = 0;
      }
    });

    this.raycaster = new THREE.Raycaster();

    this._onMoveBound = this._onPointerMove.bind(this);
    this._onLeaveBound = this._onPointerLeave.bind(this);
    this._onClickBound = this._onClick.bind(this);

    this.canvas.addEventListener('pointermove', this._onMoveBound);
    this.canvas.addEventListener('pointerleave', this._onLeaveBound);
    this.canvas.addEventListener('click', this._onClickBound);

    this._ro = new ResizeObserver(() => this._resize());
    this._ro.observe(this.canvas);

    this._io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible && !this.animationId && !this.reducedMotion) {
        this._animate();
      }
    });
    this._io.observe(this.canvas);

    this._startTime = performance.now();
    if (this.reducedMotion) {
      this._renderStill();
    } else {
      this._animate();
    }
  }

  _updateCameraFraming(W, H) {
    const aspect = W / Math.max(1, H);
    const vFov = THREE.MathUtils.degToRad(this.camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    // Fit the full 12-book angled shelf (~5.2w × 2.2h) with generous margins on every aspect ratio
    const distW = 2.75 / Math.max(0.08, Math.tan(hFov / 2));
    const distH = 1.48 / Math.max(0.08, Math.tan(vFov / 2));
    const dist = Math.max(7.6, distW, distH);
    this.camera.position.set(dist * 0.28, dist * 0.17, dist);
    this.camera.lookAt(0.0, 0.02, 0);
  }

  _resize() {
    const W = this.canvas.clientWidth;
    const H = this.canvas.clientHeight;
    if (!W || !H || !this.renderer) return;
    this.camera.aspect = W / H;
    this._updateCameraFraming(W, H);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(W, H, false);
    if (this.reducedMotion) this._renderStill();
  }

  _updatePointer(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  _onPointerMove(e) {
    this._updatePointer(e);
    this.hasPointer = true;
    this.idleTime = 0;
  }

  _onPointerLeave() {
    this.hasPointer = false;
    this.hoveredIndex = -1;
    this.canvas.style.cursor = 'default';
  }

  _onClick(e) {
    this._updatePointer(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.books);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.index;
      const vol = TREATISE_VOLUMES[idx];
      this.selectedIndex = idx;
      if (this.onSelectVolume) {
        this.onSelectVolume(vol, idx);
      }
      if (this.onOpenVolume) {
        this.onOpenVolume(vol, idx);
      } else if (vol && vol.url) {
        window.open(vol.url, '_blank', 'noopener,noreferrer');
      }
      if (this.reducedMotion) this._renderStill();
    }
  }

  _renderStill() {
    this.books.forEach((book, i) => {
      const selected = i === this.selectedIndex;
      book.position.y = selected ? 0.22 : 0;
      book.position.z = (i - TREATISE_VOLUMES.length / 2) * -0.02 + (selected ? 0.25 : 0);
      book.rotation.y = selected ? -0.24 : 0;
    });
    this.renderer.render(this.scene, this.camera);
  }

  _animate() {
    this.animationId = requestAnimationFrame(this._animate.bind(this));
    if (!this.visible) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
      return;
    }

    const now = performance.now();
    const t = (now - this._startTime) / 1000;

    let nextHover = -1;
    if (this.hasPointer) {
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.books);
      if (hits.length > 0) {
        nextHover = hits[0].object.userData.index;
      }
    }
    if (nextHover !== this.hoveredIndex) {
      this.hoveredIndex = nextHover;
      this.canvas.style.cursor = nextHover >= 0 ? 'pointer' : 'default';
      if (nextHover >= 0 && this.onSelectVolume) {
        this.selectedIndex = nextHover;
        this.onSelectVolume(TREATISE_VOLUMES[nextHover], nextHover);
      }
    }

    if (!this.hasPointer) {
      this.idleTime += 0.016;
    }

    const introDur = 1.9;
    this.books.forEach((book, i) => {
      const frac = i / Math.max(1, this.books.length - 1);
      const delay = frac * 0.55;
      const u = Math.max(0, Math.min(1, (t - delay) / (introDur - delay)));
      const introEase = 1 - Math.pow(1 - u, 3);

      let waveY = 0;
      if (this.hasPointer) {
        const pointerFrac = (this.pointer.x + 0.85) / 1.7;
        const dist = Math.abs(pointerFrac - frac);
        waveY = Math.exp(-dist * dist * 16) * 0.32;
      } else if (this.idleTime > 1.2) {
        const sweep = (Math.sin(t * 0.85) + 1) * 0.5;
        const dist = Math.abs(sweep - frac);
        waveY = Math.exp(-dist * dist * 14) * 0.22;
      }

      const floatY = Math.sin(t * 1.15 + i * 0.55) * 0.055;
      const isActive = i === this.hoveredIndex || (this.hoveredIndex === -1 && i === this.selectedIndex);
      const targetY = (1 - introEase) * -3.2 + floatY + waveY + (isActive ? 0.22 : 0);
      const targetZ = (i - TREATISE_VOLUMES.length / 2) * -0.02 + (isActive ? 0.36 : 0);
      const targetRotY = isActive ? -0.34 : Math.sin(t * 0.55 + i * 0.4) * 0.02;
      const targetRotX = isActive ? -0.06 : Math.sin(t * 0.65 + i * 0.6) * 0.018;

      const s = this.states[i];
      s.y += (targetY - s.y) * 0.12;
      s.z += (targetZ - s.z) * 0.12;
      s.rotY += (targetRotY - s.rotY) * 0.12;
      s.rotX += (targetRotX - s.rotX) * 0.1;

      book.position.y = s.y;
      book.position.z = s.z;
      book.rotation.y = s.rotY;
      book.rotation.x = s.rotX;
    });

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
    if (this._ro) this._ro.disconnect();
    if (this._io) this._io.disconnect();
    this.canvas.removeEventListener('pointermove', this._onMoveBound);
    this.canvas.removeEventListener('pointerleave', this._onLeaveBound);
    this.canvas.removeEventListener('click', this._onClickBound);
    if (this.renderer) this.renderer.dispose();
    if (this.scene) {
      this.scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
    }
  }
}
