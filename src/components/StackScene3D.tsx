import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { STACK_NODES_3D, StackNode3D } from '../data/profile';

interface StackScene3DProps {
  compact?: boolean;
  onSelectNode?: (node: StackNode3D) => void;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRadialContactTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
    g.addColorStop(0, 'rgba(18, 4, 8, 0.55)');
    g.addColorStop(0.55, 'rgba(18, 4, 8, 0.18)');
    g.addColorStop(1, 'rgba(18, 4, 8, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const StackScene3D: React.FC<StackScene3DProps> = ({ compact = false, onSelectNode }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selected, setSelected] = useState<StackNode3D>(STACK_NODES_3D[0]);
  const [webglFailed, setWebglFailed] = useState(false);
  const onSelectRef = useRef(onSelectNode);
  onSelectRef.current = onSelectNode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 240);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#23080e');
    scene.fog = new THREE.FogExp2('#23080e', 0.048);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 2.2, compact ? 9.8 : 9.1);
    camera.lookAt(0, 0, 0);

    // Warm/cool 3-point studio lighting rig
    const hemi = new THREE.HemisphereLight('#f6e7d8', '#3c121b', 0.95);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#ffdfc4', 2.4);
    keyLight.position.set(6, 8, 7);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 26;
      const d = 6;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#c45b67', 1.4);
    rimLight.position.set(-7, 2, -6);
    scene.add(rimLight);

    // Composite central 3D neural core (multi-part THREE.Group)
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    const innerGeo = new THREE.OctahedronGeometry(0.95, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: '#d97757',
      metalness: 0.78,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      emissive: '#4a121c',
      emissiveIntensity: 0.5,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    const cageGeo = new THREE.IcosahedronGeometry(1.38, 0);
    const cageMat = new THREE.MeshStandardMaterial({
      color: '#f0d6c6',
      metalness: 0.9,
      roughness: 0.28,
      wireframe: true,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    const ringGeoA = new THREE.TorusGeometry(2.35, 0.022, 12, 96);
    const ringMatA = new THREE.MeshStandardMaterial({
      color: '#e6c5b3',
      metalness: 0.85,
      roughness: 0.25,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.44;
    rootGroup.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(3.25, 0.018, 12, 112);
    const ringMatB = new THREE.MeshStandardMaterial({
      color: '#9e3a46',
      metalness: 0.7,
      roughness: 0.35,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI * 0.42;
    ringB.rotation.z = 0.25;
    rootGroup.add(ringB);

    const ringGeoC = new THREE.TorusGeometry(3.95, 0.014, 10, 120);
    const ringMatC = new THREE.MeshStandardMaterial({
      color: '#f5ece4',
      metalness: 0.65,
      roughness: 0.4,
      transparent: true,
      opacity: 0.55,
    });
    const ringC = new THREE.Mesh(ringGeoC, ringMatC);
    ringC.rotation.x = Math.PI * 0.52;
    rootGroup.add(ringC);

    // Subtle brushed pedestal ring below core
    const baseGeo = new THREE.CylinderGeometry(1.75, 2.05, 0.14, 48);
    const baseMat = new THREE.MeshStandardMaterial({
      color: '#3c0f19',
      metalness: 0.4,
      roughness: 0.68,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -2.2;
    rootGroup.add(baseMesh);

    const contactTex = createRadialContactTexture();
    const shadowGeo = new THREE.PlaneGeometry(8.5, 8.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -2.11;
    rootGroup.add(shadowDisc);

    // Orbiting skill nodes (composite bead + collar ring)
    const nodeGeo = new THREE.DodecahedronGeometry(0.28, 1);
    const collarGeo = new THREE.TorusGeometry(0.4, 0.028, 8, 28);
    const collarMat = new THREE.MeshStandardMaterial({
      color: '#f5ece4',
      metalness: 0.88,
      roughness: 0.22,
    });

    interface NodeEntry {
      data: StackNode3D;
      group: THREE.Group;
      mesh: THREE.Mesh;
      line: THREE.Line;
    }

    const nodes: NodeEntry[] = [];
    const interactables: THREE.Object3D[] = [];
    const lineMat = new THREE.LineBasicMaterial({
      color: '#f0d6c6',
      transparent: true,
      opacity: 0.22,
    });

    const disposedGeos: THREE.BufferGeometry[] = [
      innerGeo,
      cageGeo,
      ringGeoA,
      ringGeoB,
      ringGeoC,
      baseGeo,
      shadowGeo,
      nodeGeo,
      collarGeo,
    ];
    const disposedMats: THREE.Material[] = [
      innerMat,
      cageMat,
      ringMatA,
      ringMatB,
      ringMatC,
      baseMat,
      shadowMat,
      collarMat,
      lineMat,
    ];

    STACK_NODES_3D.forEach((node, idx) => {
      const nGroup = new THREE.Group();
      const mat = new THREE.MeshPhysicalMaterial({
        color: node.color,
        metalness: 0.45,
        roughness: 0.28,
        clearcoat: 0.65,
        clearcoatRoughness: 0.2,
      });
      disposedMats.push(mat);

      const sphere = new THREE.Mesh(nodeGeo, mat);
      sphere.userData = { nodeIndex: idx };
      nGroup.add(sphere);

      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.rotation.x = Math.PI * 0.35 + idx * 0.3;
      nGroup.add(collar);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(node.orbitRadius, node.height, 0),
      ]);
      disposedGeos.push(lineGeo);
      const line = new THREE.Line(lineGeo, lineMat);

      rootGroup.add(nGroup);
      rootGroup.add(line);
      interactables.push(sphere);
      nodes.push({ data: node, group: nGroup, mesh: sphere, line });
    });

    // Subtle instanced starfield particles for atmospheric depth
    const starCount = 72;
    const starGeo = new THREE.OctahedronGeometry(0.032, 0);
    const starMat = new THREE.MeshBasicMaterial({
      color: '#f2dfd3',
      transparent: true,
      opacity: 0.42,
    });
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < starCount; i++) {
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      const r = 5.4 + (i % 5) * 0.55;
      dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi) * 0.65,
        r * Math.sin(phi) * Math.sin(theta)
      );
      const sc = 0.75 + (i % 4) * 0.22;
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      stars.setMatrixAt(i, dummy.matrix);
    }
    stars.computeBoundingSphere();
    rootGroup.add(stars);
    disposedGeos.push(starGeo);
    disposedMats.push(starMat);

    // Pointer orbit interaction
    let targetYaw = 0.25;
    let targetPitch = 0.14;
    let currentYaw = 0.25;
    let currentPitch = 0.14;
    let dragging = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let activeIdx = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDist += Math.hypot(dx, dy);
      targetYaw += dx * 0.008;
      targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.005, -0.55, 0.75);
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const wasClick = movedDist < 6;
      dragging = false;
      if (!wasClick) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.nodeIndex as number;
        activeIdx = idx;
        setSelected(STACK_NODES_3D[idx]);
        onSelectRef.current?.(STACK_NODES_3D[idx]);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 200);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function updateScene(dt: number) {
      elapsed += dt;
      if (!dragging) {
        targetYaw += dt * 0.14;
      }
      currentYaw = THREE.MathUtils.damp(currentYaw, targetYaw, 5.5, dt);
      currentPitch = THREE.MathUtils.damp(currentPitch, targetPitch, 5.5, dt);

      rootGroup.rotation.y = currentYaw;
      rootGroup.rotation.x = currentPitch;

      innerCore.rotation.y = elapsed * 0.48;
      innerCore.rotation.x = elapsed * 0.24;
      cageMesh.rotation.y = -elapsed * 0.28;
      cageMesh.rotation.z = elapsed * 0.18;

      ringA.rotation.z = elapsed * 0.16;
      ringB.rotation.z = -elapsed * 0.12 + 0.25;

      for (let i = 0; i < nodes.length; i++) {
        const entry = nodes[i];
        const ang = entry.data.phase + elapsed * entry.data.orbitSpeed;
        const x = Math.cos(ang) * entry.data.orbitRadius;
        const z = Math.sin(ang) * entry.data.orbitRadius;
        const y = entry.data.height + Math.sin(elapsed * 1.1 + i) * 0.12;
        entry.group.position.set(x, y, z);
        entry.group.rotation.y = elapsed * 0.7 + i;

        const targetScale = i === activeIdx ? 1.38 : 1.0;
        const curScale = entry.group.scale.x;
        const nextScale = THREE.MathUtils.damp(curScale, targetScale, 8, dt);
        entry.group.scale.setScalar(nextScale);

        const posAttr = entry.line.geometry.getAttribute('position') as THREE.BufferAttribute;
        _vec3A.set(0, 0, 0);
        _vec3B.set(x, y, z);
        posAttr.setXYZ(0, _vec3A.x, _vec3A.y, _vec3A.z);
        posAttr.setXYZ(1, _vec3B.x, _vec3B.y, _vec3B.z);
        posAttr.needsUpdate = true;
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      updateScene(dt);
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // Initial render
    updateScene(0.016);
    renderer.render(scene, camera);
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      disposedGeos.forEach((g) => g.dispose());
      disposedMats.forEach((m) => m.dispose());
      contactTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [compact]);

  return (
    <div className="relative w-full h-full bg-[#23080e] text-[#f5ece4] select-none overflow-hidden">
      {webglFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
          <p className="text-lg font-bold tracking-tight">Interactive Stack Topology</p>
          <p className="text-sm text-[#e6c5b3] mt-1">
            LangGraph · Gemini API · ChromaDB · FAISS · React · Next.js · PostgreSQL · Docker
          </p>
        </div>
      ) : (
        <div
          ref={mountRef}
          data-testid="stack-3d-canvas"
          className="w-full h-full cursor-grab active:cursor-grabbing"
        />
      )}

      {/* Minimal non-blurred solid surface inspection card at bottom */}
      <div
        className={`absolute left-3 right-3 ${
          compact ? 'bottom-3 px-3.5 py-2.5 flex-col items-start gap-2' : 'bottom-4 px-5 py-3.5 flex-row items-center justify-between gap-4'
        } bg-[#1b050a]/92 border border-[#f0d6c6]/20 rounded-md flex pointer-events-auto`}
      >
        <div className="min-w-0 w-full">
          <div className="flex items-center gap-2 text-[10.5px] font-semibold tracking-wider text-[#e6b89c] uppercase whitespace-nowrap">
            <span>{selected.group}</span>
            <span aria-hidden="true">·</span>
            <span>Drag to orbit · Click nodes</span>
          </div>
          <div className="font-bold text-sm text-white leading-tight mt-0.5 truncate">
            {selected.name}
          </div>
          <p className="text-xs text-[#f0d6c6]/85 leading-snug mt-0.5 truncate">
            {selected.detail}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {STACK_NODES_3D.slice(0, 5).map((n) => (
            <button
              key={n.name}
              type="button"
              onClick={() => {
                setSelected(n);
                onSelectNode?.(n);
              }}
              className={`px-2 py-1 text-[10px] font-semibold rounded border transition-colors whitespace-nowrap cursor-pointer ${
                selected.name === n.name
                  ? 'bg-[#f0d6c6] text-[#3a0a14] border-[#f0d6c6]'
                  : 'bg-transparent text-[#f0d6c6] border-[#f0d6c6]/25 hover:border-[#f0d6c6]/60'
              }`}
            >
              {n.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
