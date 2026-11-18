"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const cubeColors = [0x00693f, 0x1ea044, 0x005336, 0x147a4e, 0x2d9d68, 0x0b4530];

export function HeroInteractiveArt() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountedContainer = mountRef.current;
    if (!mountedContainer) {
      return;
    }
    const container: HTMLDivElement = mountedContainer;

    const scene = new THREE.Scene();
    const baseDistance = 8.8;
    const minAspect = 1.08;

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, baseDistance);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.25));

    const keyLight = new THREE.DirectionalLight(0xc9ffdc, 2.2);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x1ea044, 1.5);
    fillLight.position.set(-8, -8, -5);
    scene.add(fillLight);

    const accentLight = new THREE.PointLight(0x8bf0ad, 2.4, 20);
    accentLight.position.set(0, 2, 6);
    scene.add(accentLight);

    const mainGroup = new THREE.Group();
    mainGroup.rotation.set(0.5, 0.6, -0.2);
    scene.add(mainGroup);

    const cubeGeometry = new RoundedBoxGeometry(1.05, 1.05, 1.05, 3, 0.12);
    const edgeGeometry = new THREE.EdgesGeometry(cubeGeometry, 30);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0xb4ffcc,
      opacity: 0.32,
      transparent: true,
    });
    const cubeMaterials: THREE.MeshPhysicalMaterial[] = [];
    const cubeMotion: {
      baseX: number;
      baseY: number;
      baseZ: number;
      phase: number;
      rotationX: number;
      rotationY: number;
    }[] = [];

    const gridSize = 3;
    const spacing = 1.25;
    const offset = ((gridSize - 1) * spacing) / 2;
    let cubeIndex = 0;

    for (let x = 0; x < gridSize; x += 1) {
      for (let y = 0; y < gridSize; y += 1) {
        for (let z = 0; z < gridSize; z += 1) {
          if (x === 1 && y === 1 && z === 1) {
            continue;
          }

          const spread = (x + y + z) % 2 === 0 ? 1.18 : 1;
          const baseX = (x * spacing - offset) * spread;
          const baseY = (y * spacing - offset) * spread;
          const baseZ = (z * spacing - offset) * spread;
          const color = cubeColors[(x * 9 + y * 3 + z) % cubeColors.length];
          const material = new THREE.MeshPhysicalMaterial({
            color,
            clearcoat: 0.48,
            clearcoatRoughness: 0.2,
            emissive: 0x064e3b,
            emissiveIntensity: 0.16,
            metalness: 0.14,
            roughness: 0.28,
          });
          cubeMaterials.push(material);

          const cube = new THREE.Mesh(cubeGeometry, material);
          cube.position.set(baseX, baseY, baseZ);
          cube.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));
          mainGroup.add(cube);
          cubeMotion.push({
            baseX,
            baseY,
            baseZ,
            phase: cubeIndex * 1.37,
            rotationX: ((cubeIndex % 5) - 2) * 0.0008,
            rotationY: ((cubeIndex % 7) - 3) * 0.0007,
          });
          cubeIndex += 1;
        }
      }
    }

    let targetRotationX = 0.5;
    let targetRotationY = 0.6;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function renderAtCurrentRotation() {
      renderer.render(scene, camera);
    }

    function handlePointerMove(event: PointerEvent) {
      const bounds = container.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / (bounds.width || 1) - 0.5;
      const y = (event.clientY - bounds.top) / (bounds.height || 1) - 0.5;

      targetRotationY = 0.6 + x * 1.6;
      targetRotationX = 0.5 + y * 1.2;

      if (reducedMotion.matches) {
        mainGroup.rotation.x = targetRotationX;
        mainGroup.rotation.y = targetRotationY;
        renderAtCurrentRotation();
      }
    }

    function handlePointerLeave() {
      targetRotationX = 0.5;
      targetRotationY = 0.6;

      if (reducedMotion.matches) {
        mainGroup.rotation.x = targetRotationX;
        mainGroup.rotation.y = targetRotationY;
        renderAtCurrentRotation();
      }
    }

    function resize() {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) {
        return;
      }

      const aspect = width / height;
      camera.aspect = aspect;

      // Maintain safe horizontal clearance so rotating 3D cubes never crop on narrow/tall viewports
      camera.position.z = aspect < minAspect ? baseDistance * (minAspect / aspect) : baseDistance;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
      renderAtCurrentRotation();
    }

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    let frameId = 0;
    if (!reducedMotion.matches) {
      function animate(time: number) {
        frameId = window.requestAnimationFrame(animate);
        const elapsed = time / 1000;

        mainGroup.rotation.x += (targetRotationX - mainGroup.rotation.x) * 0.045;
        mainGroup.rotation.y += (targetRotationY - mainGroup.rotation.y) * 0.045 + 0.002;

        let index = 0;
        mainGroup.children.forEach((child) => {
          if (!(child instanceof THREE.Mesh)) {
            return;
          }

          const motion = cubeMotion[index];
          const wave = Math.sin(elapsed * 1.8 + motion.phase) * 0.15;
          const scale = 1 + wave * 0.1;
          child.position.set(motion.baseX * scale, motion.baseY * scale, motion.baseZ * scale);
          child.rotation.x += motion.rotationX;
          child.rotation.y += motion.rotationY;
          index += 1;
        });

        renderer.render(scene, camera);
      }

      animate(0);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      cubeGeometry.dispose();
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      cubeMaterials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      aria-label="Interactive 3D cluster of floating green cubes. Move the pointer to rotate."
      className="hero-art"
      ref={mountRef}
      role="img"
    />
  );
}
