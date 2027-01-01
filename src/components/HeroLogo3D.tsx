"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { brandInfo } from "@/data/multimediaData";

const MODEL_PATH = "/models/logo-multimedia.glb";

export function HeroLogo3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let disposed = false;
    let rafId = 0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.94;
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Environment reflection seimbang (mendekati warna cyan-biru logo asli)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.45;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // Pencahayaan studio seimbang agar cyan terang & biru tua akurat seperti logo asli
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xe6f8ff, 0x16325c, 0.52);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.58);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.28);
    fillLight.position.set(-3, -4, 4);
    scene.add(fillLight);

    // Pivot group supaya rotasi selalu dari titik tengah logo
    const pivot = new THREE.Group();
    scene.add(pivot);

    // Load model .glb asli
    const loader = new GLTFLoader();
    let loadedRoot: THREE.Object3D | null = null;

    loader.load(
      MODEL_PATH,
      (gltf) => {
        if (disposed) return;

        const root = gltf.scene;
        loadedRoot = root;

        root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            const materials = Array.isArray(obj.material)
              ? obj.material
              : [obj.material];
            for (const mat of materials) {
              if (mat instanceof THREE.MeshStandardMaterial) {
                mat.roughness = 0.48;
                mat.metalness = 0.08;
                mat.envMapIntensity = 0.42;
                mat.needsUpdate = true;
              }
            }
          }
        });

        // Auto-center dan auto-scale dengan margin lega agar tidak pernah terpotong
        const box = new THREE.Box3().setFromObject(root);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.58 / maxDim;

        root.scale.setScalar(scale);
        root.position.set(
          -center.x * scale,
          -center.y * scale,
          -center.z * scale
        );

        pivot.add(root);

        if (prefersReduced) {
          pivot.rotation.set(0.14, -0.38, -0.04);
          renderer.render(scene, camera);
        }

        setLoaded(true);
      },
      undefined,
      () => {
        if (!disposed) {
          setError(true);
        }
      }
    );

    // Resize observer agar tajam di semua ukuran layar
    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Rotasi otomatis tenang, lambat, dan lembut pada sumbu X, Y, dan Z
    const start = performance.now();
    const animate = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      if (prefersReduced) return;

      const t = (now - start) / 1000;
      pivot.rotation.y = t * 0.42;
      pivot.rotation.x = Math.sin(t * 0.46) * 0.16;
      pivot.rotation.z = Math.sin(t * 0.34) * 0.07;
      pivot.position.y = Math.sin(t * 0.85) * 0.06;

      renderer.render(scene, camera);
    };

    if (!prefersReduced) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();

      if (loadedRoot) {
        loadedRoot.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              m?.dispose();
            }
          }
        });
      }

      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="pointer-events-none relative flex h-[260px] w-full select-none items-center justify-center sm:h-[340px] lg:h-[420px]"
      aria-label={`Logo 3D ${brandInfo.name}`}
    >
      {/* Ambient glow mengikuti tema aktif */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[220px] w-[220px] rounded-full blur-3xl sm:h-[300px] sm:w-[300px] lg:h-[370px] lg:w-[370px]"
        style={{ backgroundColor: "var(--accent-soft)" }}
      />

      {/* Fallback logo 2D selama model 3D dimuat / jika WebGL gagal */}
      {(!loaded || error) && (
        <img
          src={brandInfo.logoPath}
          alt={`Logo ${brandInfo.name}`}
          className="pointer-events-none absolute h-[170px] w-[225px] object-contain sm:h-[225px] sm:w-[300px] lg:h-[270px] lg:w-[360px]"
          style={{ filter: "var(--logo-filter)" }}
        />
      )}

      {/* Three.js WebGL Canvas (non-interaktif) */}
      {!error && (
        <div
          ref={containerRef}
          className={`pointer-events-none relative z-10 h-full w-full transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          style={{ filter: "contrast(1.06) saturate(1.14) brightness(1.02)" }}
        />
      )}
    </div>
  );
}
