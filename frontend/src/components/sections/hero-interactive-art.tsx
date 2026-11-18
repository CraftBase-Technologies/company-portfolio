"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const cubeColors = [
  0x2563eb, // Vibrant Royal Blue
  0x3b82f6, // Electric Azure
  0x1d4ed8, // Deep Sapphire Blue
  0x38bdf8, // Luminous Cyan / Sky Blue
  0x0284c7, // Cerulean Blue
  0x60a5fa, // Light Luminous Blue
  0x1e40af, // Deep Cobalt Blue
];

const voxelLayout: [number, number, number][] = [
  // Top towers
  [0, 2.2, 0],
  [0, 2.2, -1],
  [1, 2.2, 0],
  [1, 2.2, -1],

  // Upper row
  [-1.5, 1.1, 0],
  [-1.5, 1.1, 1],
  [-0.5, 1.1, 0],
  [-0.5, 1.1, 1],
  [-0.5, 1.1, -1],
  [0.5, 1.1, 0],
  [0.5, 1.1, 1],
  [0.5, 1.1, -1],
  [1.5, 1.1, 0],
  [1.5, 1.1, 1],
  [2.2, 1.1, 0],

  // Middle core (dense)
  [-2.0, 0, 0],
  [-2.0, 0, 1],
  [-1.0, 0, 0],
  [-1.0, 0, 1],
  [-1.0, 0, -1],
  [0, 0, 1],
  [0, 0, 0],
  [0, 0, -1],
  [1.0, 0, 1],
  [1.0, 0, 0],
  [1.0, 0, -1],
  [2.0, 0, 0],
  [2.0, 0, 1],
  [2.8, 0.1, 0], // The prominent jutting cube on the right

  // Lower row
  [-2.0, -1.1, 0],
  [-1.5, -1.1, 1],
  [-1.0, -1.1, 0],
  [-1.0, -1.1, -1],
  [-0.2, -1.1, 0],
  [-0.2, -1.1, 1],
  [0.8, -1.1, 0],
  [0.8, -1.1, 1],
  [0.8, -1.1, -1],
  [1.8, -1.1, 0],

  // Bottom steps (left weighted)
  [-2.0, -2.2, 0],
  [-2.0, -2.2, 1],
  [-1.0, -2.2, 0],
  [-1.0, -2.2, 1],
  [0, -2.2, 0],
];

export function HeroInteractiveArt() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountedContainer = mountRef.current;
    if (!mountedContainer) {
      return;
    }
    const container: HTMLDivElement = mountedContainer;

    const scene = new THREE.Scene();
    const baseDistance = 10.8;

    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, baseDistance);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Procedural Reflection Environment Map for rich glass and specular reflections
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 512;
    envCanvas.height = 256;
    const envCtx = envCanvas.getContext("2d");
    if (envCtx) {
      const gradient = envCtx.createLinearGradient(0, 0, 0, 256);
      gradient.addColorStop(0, "#ffffff");
      gradient.addColorStop(0.18, "#bae6fd");
      gradient.addColorStop(0.42, "#38bdf8");
      gradient.addColorStop(0.68, "#1d4ed8");
      gradient.addColorStop(0.88, "#0f172a");
      gradient.addColorStop(1.0, "#0284c7");
      envCtx.fillStyle = gradient;
      envCtx.fillRect(0, 0, 512, 256);
    }
    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    // Ambient and directional lighting for color reflection
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));

    const keyLight = new THREE.DirectionalLight(0xf0f9ff, 2.6);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x2563eb, 2.2);
    fillLight.position.set(-8, -8, -4);
    scene.add(fillLight);

    const cyanRimLight = new THREE.PointLight(0x38bdf8, 3.2, 25);
    cyanRimLight.position.set(-5, 6, 4);
    scene.add(cyanRimLight);

    const dynamicLight = new THREE.PointLight(0x93c5fd, 3.0, 26);
    dynamicLight.position.set(4, 3, 6);
    scene.add(dynamicLight);

    // The entire chunk group
    const mainGroup = new THREE.Group();
    mainGroup.rotation.set(0.36, 0.45, -0.08);
    scene.add(mainGroup);

    const cubeGeometry = new RoundedBoxGeometry(0.96, 0.96, 0.96, 3, 0.14);
    const edgeGeometry = new THREE.EdgesGeometry(cubeGeometry, 26);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x93c5fd,
      opacity: 0.38,
      transparent: true,
    });

    const cubeMaterials: THREE.MeshPhysicalMaterial[] = [];
    const spacing = 1.05;
    const centerOffsetX = 0.35; // centers the asymmetrical voxel layout on the origin
    const centerOffsetY = -0.22; // centers the forward-tilted cluster vertically

    voxelLayout.forEach(([vx, vy, vz], index) => {
      const color = cubeColors[index % cubeColors.length];
      const material = new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.14,
        roughness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        transmission: 0.6,
        thickness: 1.3,
        ior: 1.5,
        reflectivity: 0.95,
        specularIntensity: 1.0,
        specularColor: new THREE.Color(0xdbeafe),
        attenuationColor: new THREE.Color(0x1d4ed8),
        attenuationDistance: 0.85,
        transparent: true,
        opacity: 0.94,
      });
      cubeMaterials.push(material);

      const cube = new THREE.Mesh(cubeGeometry, material);
      cube.position.set((vx - centerOffsetX) * spacing, (vy - centerOffsetY) * spacing, vz * spacing);
      cube.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));
      mainGroup.add(cube);
    });

    let targetTiltX = 0.36;
    let targetTiltY = 0.45;
    let baseRotationY = 0.45;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function renderAtCurrentRotation() {
      renderer.render(scene, camera);
    }

    function handlePointerMove(event: PointerEvent) {
      const bounds = container.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / (bounds.width || 1) - 0.5;
      const y = (event.clientY - bounds.top) / (bounds.height || 1) - 0.5;

      targetTiltY = 0.45 + x * 0.9;
      targetTiltX = 0.36 + y * 0.7;

      if (reducedMotion.matches) {
        mainGroup.rotation.x = targetTiltX;
        mainGroup.rotation.y = targetTiltY;
        renderAtCurrentRotation();
      }
    }

    function handlePointerLeave() {
      targetTiltX = 0.36;
      targetTiltY = 0.45;

      if (reducedMotion.matches) {
        mainGroup.rotation.x = targetTiltX;
        mainGroup.rotation.y = targetTiltY;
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

      // Ensure the cluster is never cropped from the bottom, top, or sides at any viewport size
      const safeHalfY = 3.9;
      const safeHalfX = 3.7;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const halfTan = Math.tan(vFovRad / 2);

      const requiredZ_Vertical = safeHalfY / halfTan;
      const requiredZ_Horizontal = safeHalfX / (halfTan * aspect);

      camera.position.z = Math.max(requiredZ_Vertical, requiredZ_Horizontal);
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

        // The entire chunk of cubes rotates slowly as a single monolithic unit
        baseRotationY += 0.0022;

        mainGroup.rotation.y += (baseRotationY + (targetTiltY - 0.45) - mainGroup.rotation.y) * 0.04;
        mainGroup.rotation.x += (targetTiltX + Math.sin(elapsed * 0.7) * 0.02 - mainGroup.rotation.x) * 0.04;
        mainGroup.rotation.z = -0.08 + Math.cos(elapsed * 0.5) * 0.015;

        // Subtle, smooth floating motion for the entire chunk
        mainGroup.position.y = Math.sin(elapsed * 1.1) * 0.05;

        // Moving reflection light casts gliding specular glints across the glass faces
        dynamicLight.position.x = Math.sin(elapsed * 0.8) * 7;
        dynamicLight.position.y = Math.cos(elapsed * 0.6) * 5 + 3;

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
      envTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      aria-label="Interactive 3D cluster of reflective blue glass cubes rotating slowly. Move the pointer to tilt."
      className="hero-art"
      ref={mountRef}
      role="img"
    />
  );
}
