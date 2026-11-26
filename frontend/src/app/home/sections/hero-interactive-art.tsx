"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const cubeColors = [
  0x00693f, // Signature CraftBase Forest Green
  0x1ea044, // Vibrant Emerald
  0x005336, // Deep Pine / Dark Forest
  0x2d9d68, // Luminous Mint Green
  0x147a4e, // Viridian Green
  0x10b981, // Radiant Jade
  0x064e3b, // Deepest Pine Emerald
  0x34d399, // Bright Seafoam Mint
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

interface CubeState {
  mesh: THREE.Mesh;
  material: THREE.MeshPhysicalMaterial;
  basePosition: THREE.Vector3;
  currentOffset: THREE.Vector3;
  targetOffset: THREE.Vector3;
  velocity: THREE.Vector3;
}

export function HeroInteractiveArt() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mountedContainer = mountRef.current;
    if (!mountedContainer) {
      return;
    }
    const container: HTMLDivElement = mountedContainer;
    container.style.touchAction = "none";
    container.style.userSelect = "none";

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

    // Procedural organic frosted-glass micro-bump & roughness texture
    const noiseCanvas = document.createElement("canvas");
    noiseCanvas.width = 256;
    noiseCanvas.height = 256;
    const nCtx = noiseCanvas.getContext("2d");
    if (nCtx) {
      const imgData = nCtx.createImageData(256, 256);
      const d = imgData.data;
      for (let y = 0; y < 256; y++) {
        for (let x = 0; x < 256; x++) {
          const nx = x / 256;
          const ny = y / 256;
          const val1 = Math.sin(nx * 14 + Math.cos(ny * 12)) * 0.5 + 0.5;
          const val2 = Math.sin((nx + ny) * 28 + Math.sin(nx * 20)) * 0.25 + 0.25;
          const grain = (Math.random() - 0.5) * 0.24;
          const combined = Math.min(1, Math.max(0, val1 * 0.5 + val2 * 0.3 + 0.2 + grain));
          const byte = Math.floor(combined * 255);
          const idx = (y * 256 + x) * 4;
          d[idx] = byte;
          d[idx + 1] = byte;
          d[idx + 2] = byte;
          d[idx + 3] = 255;
        }
      }
      nCtx.putImageData(imgData, 0, 0);
    }
    const frostedTexture = new THREE.CanvasTexture(noiseCanvas);
    frostedTexture.wrapS = THREE.RepeatWrapping;
    frostedTexture.wrapT = THREE.RepeatWrapping;
    frostedTexture.repeat.set(1.5, 1.5);

    // Procedural Reflection Environment Map for brand theme
    const envCanvas = document.createElement("canvas");
    envCanvas.width = 512;
    envCanvas.height = 256;
    const envCtx = envCanvas.getContext("2d");
    if (envCtx) {
      const gradient = envCtx.createLinearGradient(0, 0, 0, 256);
      gradient.addColorStop(0, "#ffffff");      // White specular reflections
      gradient.addColorStop(0.18, "#d1fae5");    // Luminous mint highlight
      gradient.addColorStop(0.42, "#34d399");    // Radiant seafoam green
      gradient.addColorStop(0.68, "#00693f");    // Brand forest green
      gradient.addColorStop(0.88, "#022c22");    // Deep pine shadow
      gradient.addColorStop(1.0, "#065f46");     // Emerald base
      envCtx.fillStyle = gradient;
      envCtx.fillRect(0, 0, 512, 256);
    }
    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = envTexture;

    // Ambient and directional lighting tuned to brand green tones
    scene.add(new THREE.AmbientLight(0xffffff, 1.15));

    const keyLight = new THREE.DirectionalLight(0xf0fdf4, 2.7);
    keyLight.position.set(8, 10, 10);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x00693f, 2.4);
    fillLight.position.set(-8, -8, -4);
    scene.add(fillLight);

    const mintRimLight = new THREE.PointLight(0x86efac, 3.2, 25);
    mintRimLight.position.set(-5, 6, 4);
    scene.add(mintRimLight);

    const dynamicLight = new THREE.PointLight(0xa7f3d0, 3.2, 26);
    dynamicLight.position.set(4, 3, 6);
    scene.add(dynamicLight);

    // The whole chunk group
    const mainGroup = new THREE.Group();
    mainGroup.rotation.set(0.36, 0.45, -0.08);
    scene.add(mainGroup);

    const cubeGeometry = new RoundedBoxGeometry(0.96, 0.96, 0.96, 3, 0.14);
    const edgeGeometry = new THREE.EdgesGeometry(cubeGeometry, 26);
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x86efac,
      opacity: 0.38,
      transparent: true,
    });

    const cubes: THREE.Mesh[] = [];
    const cubeStates: CubeState[] = [];
    const spacing = 1.05;
    const centerOffsetX = 0.35; // centers the asymmetrical voxel layout horizontally
    const centerOffsetY = -0.22; // centers the forward-tilted cluster vertically

    voxelLayout.forEach(([vx, vy, vz], index) => {
      const color = cubeColors[index % cubeColors.length];
      const material = new THREE.MeshPhysicalMaterial({
        color,
        emissive: 0x005336,
        emissiveIntensity: 0.0,
        metalness: 0.12,
        roughness: 0.22,
        roughnessMap: frostedTexture,
        bumpMap: frostedTexture,
        bumpScale: 0.022,
        clearcoat: 1.0,
        clearcoatRoughness: 0.07,
        transmission: 0.62,
        thickness: 1.35,
        ior: 1.52,
        reflectivity: 0.95,
        specularIntensity: 1.0,
        specularColor: new THREE.Color(0xdcfce7),
        attenuationColor: new THREE.Color(0x064e3b),
        attenuationDistance: 0.85,
        transparent: true,
        opacity: 0.95,
      });

      const cube = new THREE.Mesh(cubeGeometry, material);
      const basePos = new THREE.Vector3(
        (vx - centerOffsetX) * spacing,
        (vy - centerOffsetY) * spacing,
        vz * spacing
      );
      cube.position.copy(basePos);
      cube.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));
      mainGroup.add(cube);

      cubes.push(cube);
      cubeStates.push({
        mesh: cube,
        material,
        basePosition: basePos,
        currentOffset: new THREE.Vector3(),
        targetOffset: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
      });
    });

    // Raycasting and Drag-Slide State
    const raycaster = new THREE.Raycaster();
    const pointerCoords = new THREE.Vector2();
    const dragPlane = new THREE.Plane();
    const dragStartPoint = new THREE.Vector3();
    const planeIntersect = new THREE.Vector3();

    let isDragging = false;
    let activeCubeIndex = -1;
    let hoveredCubeIndex = -1;
    let baseRotationY = 0.45;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updatePointerCoords(event: PointerEvent) {
      const bounds = container.getBoundingClientRect();
      pointerCoords.x = ((event.clientX - bounds.left) / (bounds.width || 1)) * 2 - 1;
      pointerCoords.y = -((event.clientY - bounds.top) / (bounds.height || 1)) * 2 + 1;
    }

    function handlePointerDown(event: PointerEvent) {
      updatePointerCoords(event);
      raycaster.setFromCamera(pointerCoords, camera);
      const intersects = raycaster.intersectObjects(cubes, false);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const hitMesh = hit.object as THREE.Mesh;
        const index = cubes.indexOf(hitMesh);

        if (index !== -1) {
          activeCubeIndex = index;
          isDragging = true;
          container.setPointerCapture(event.pointerId);
          container.style.cursor = "grabbing";

          // Create virtual drag plane facing camera at the hit point
          const cameraDir = new THREE.Vector3();
          camera.getWorldDirection(cameraDir);
          dragPlane.setFromNormalAndCoplanarPoint(cameraDir.negate(), hit.point);
          dragStartPoint.copy(hit.point);
        }
      }
    }

    function handlePointerMove(event: PointerEvent) {
      updatePointerCoords(event);

      if (isDragging && activeCubeIndex !== -1) {
        raycaster.setFromCamera(pointerCoords, camera);
        if (raycaster.ray.intersectPlane(dragPlane, planeIntersect)) {
          const worldDelta = planeIntersect.clone().sub(dragStartPoint);

          // Transform world drag displacement into the rotating cluster's local coordinates
          const invQuat = mainGroup.quaternion.clone().invert();
          const localDelta = worldDelta.applyQuaternion(invQuat);

          // Maximum slide displacement so cubes slide out smoothly without flying away
          const maxSlide = 2.4;
          if (localDelta.length() > maxSlide) {
            localDelta.setLength(maxSlide);
          }

          cubeStates[activeCubeIndex].targetOffset.copy(localDelta);
        }
      } else {
        // Hover detection: highlight single cube and update cursor
        raycaster.setFromCamera(pointerCoords, camera);
        const intersects = raycaster.intersectObjects(cubes, false);

        if (intersects.length > 0) {
          container.style.cursor = "grab";
          hoveredCubeIndex = cubes.indexOf(intersects[0].object as THREE.Mesh);
        } else {
          container.style.cursor = "default";
          hoveredCubeIndex = -1;
        }
      }
    }

    function handlePointerUp(event: PointerEvent) {
      if (isDragging) {
        if (activeCubeIndex !== -1) {
          // Release single cube: spring-slide smoothly back into its slot in the cluster
          cubeStates[activeCubeIndex].targetOffset.set(0, 0, 0);
        }
        isDragging = false;
        activeCubeIndex = -1;
        try {
          container.releasePointerCapture(event.pointerId);
        } catch {
          // ignore if already released
        }
      }
      container.style.cursor = hoveredCubeIndex !== -1 ? "grab" : "default";
    }

    function resize() {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) {
        return;
      }

      const aspect = width / height;
      camera.aspect = aspect;

      // Safe boundaries so cluster is never cropped from bottom, top, or sides
      const safeHalfY = 3.9;
      const safeHalfX = 3.7;
      const vFovRad = (camera.fov * Math.PI) / 180;
      const halfTan = Math.tan(vFovRad / 2);

      const requiredZ_Vertical = safeHalfY / halfTan;
      const requiredZ_Horizontal = safeHalfX / (halfTan * aspect);

      camera.position.z = Math.max(requiredZ_Vertical, requiredZ_Horizontal);
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    }

    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerup", handlePointerUp);
    container.addEventListener("pointercancel", handlePointerUp);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    let frameId = 0;
    if (!reducedMotion.matches) {
      function animate(time: number) {
        frameId = window.requestAnimationFrame(animate);
        const elapsed = time / 1000;

        // Steady monolithic slow rotation of the entire chunk (no mouse-tilt on the group)
        baseRotationY += 0.0022;
        mainGroup.rotation.y = baseRotationY;
        mainGroup.rotation.x = 0.36 + Math.sin(elapsed * 0.7) * 0.015;
        mainGroup.rotation.z = -0.08 + Math.cos(elapsed * 0.5) * 0.01;

        // Gentle floating motion
        mainGroup.position.y = Math.sin(elapsed * 1.1) * 0.05;

        // Moving reflection light casts gliding specular glints across the glass faces
        dynamicLight.position.x = Math.sin(elapsed * 0.8) * 7;
        dynamicLight.position.y = Math.cos(elapsed * 0.6) * 5 + 3;

        // Spring physics for sliding individual cubes
        const springStrength = 0.16;
        const damping = 0.78;

        for (let i = 0; i < cubeStates.length; i++) {
          const state = cubeStates[i];

          // F = k * (target - current)
          const force = state.targetOffset.clone().sub(state.currentOffset).multiplyScalar(springStrength);
          state.velocity.add(force).multiplyScalar(damping);
          state.currentOffset.add(state.velocity);

          state.mesh.position.copy(state.basePosition).add(state.currentOffset);

          // Subtle interactive hover / active highlight
          const isTargeted = i === hoveredCubeIndex || (isDragging && i === activeCubeIndex);
          const targetEmissive = isTargeted ? 0.45 : 0.0;
          state.material.emissiveIntensity += (targetEmissive - state.material.emissiveIntensity) * 0.15;
        }

        renderer.render(scene, camera);
      }

      animate(0);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointercancel", handlePointerUp);
      cubeGeometry.dispose();
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      cubeStates.forEach((state) => state.material.dispose());
      frostedTexture.dispose();
      envTexture.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      aria-label="Interactive 3D cluster of reflective green frosted glass cubes. Click and drag individual cubes to slide them in any direction."
      className="hero-art"
      ref={mountRef}
      role="img"
    />
  );
}
