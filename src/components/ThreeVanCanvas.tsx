"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useApp } from "@/context/AppContext";

export default function ThreeVanCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { simulationState, vanSpeed } = useApp();

  // Keep speed in a ref to avoid recreating the canvas loop
  const speedRef = useRef(0);
  useEffect(() => {
    speedRef.current = simulationState === "running" ? (vanSpeed || 35) : 0;
  }, [simulationState, vanSpeed]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene, Camera, and Renderer Setup
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background to blend with #F6F1E9

    // High fidelity shadow mapping and antialiasing
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(7, 4, 8); // Elegant perspective angle pointing at side-front
    camera.lookAt(0, 0.5, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Lights Setup
    const ambientLight = new THREE.AmbientLight(0xfff7e6, 0.8); // Warm soft ambient light
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffe6b3, 1.5); // Sunlight
    mainLight.position.set(5, 8, 5);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 1024;
    mainLight.shadow.mapSize.height = 1024;
    mainLight.shadow.bias = -0.001;
    scene.add(mainLight);

    // Highlight light from the side
    const fillLight = new THREE.DirectionalLight(0xff8400, 0.4); // Brand orange highlight
    fillLight.position.set(-5, 3, -5);
    scene.add(fillLight);

    // 3. Van Construction (Stylized Premium Model)
    const vanGroup = new THREE.Group();
    scene.add(vanGroup);

    // Common Materials
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xffd93d, // Yellow
      roughness: 0.15,
      metalness: 0.1,
    });
    
    const trimMaterial = new THREE.MeshStandardMaterial({
      color: 0xff8400, // Brand Orange stripe
      roughness: 0.2,
      metalness: 0.1,
    });

    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a2e3b, // Dark navy reflecting glass
      roughness: 0.05,
      metalness: 0.9,
    });

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc, // Bumper chrome
      roughness: 0.1,
      metalness: 0.9,
    });

    const wheelMaterial = new THREE.MeshStandardMaterial({
      color: 0x1f1f1f, // Black rubber
      roughness: 0.7,
    });

    const hubcapMaterial = new THREE.MeshStandardMaterial({
      color: 0xdddddd,
      roughness: 0.1,
      metalness: 0.9,
    });

    // Sub-part A: Chassis/Lower Body
    const lowerBodyGeo = new THREE.BoxGeometry(3.5, 0.8, 1.6);
    const lowerBody = new THREE.Mesh(lowerBodyGeo, bodyMaterial);
    lowerBody.position.y = 0.55;
    lowerBody.castShadow = true;
    lowerBody.receiveShadow = true;
    vanGroup.add(lowerBody);

    // Sub-part B: Cabin/Upper Body
    const upperBodyGeo = new THREE.BoxGeometry(2.8, 0.9, 1.54);
    const upperBody = new THREE.Mesh(upperBodyGeo, bodyMaterial);
    upperBody.position.set(-0.25, 1.35, 0);
    upperBody.castShadow = true;
    upperBody.receiveShadow = true;
    vanGroup.add(upperBody);

    // Sub-part C: Engine hood (Front nose)
    const hoodGeo = new THREE.BoxGeometry(0.7, 0.5, 1.54);
    const hood = new THREE.Mesh(hoodGeo, bodyMaterial);
    hood.position.set(1.5, 0.7, 0);
    hood.castShadow = true;
    hood.receiveShadow = true;
    vanGroup.add(hood);

    // Sub-part D: Brand Stripes
    const stripeLeftGeo = new THREE.BoxGeometry(3.4, 0.08, 0.03);
    const stripeLeft = new THREE.Mesh(stripeLeftGeo, trimMaterial);
    stripeLeft.position.set(0, 0.5, 0.81);
    vanGroup.add(stripeLeft);

    const stripeRight = stripeLeft.clone();
    stripeRight.position.z = -0.81;
    vanGroup.add(stripeRight);

    // Sub-part E: Windows (Glassmorphism look)
    // Windshield (Front window)
    const windshieldGeo = new THREE.BoxGeometry(0.04, 0.7, 1.4);
    const windshield = new THREE.Mesh(windshieldGeo, glassMaterial);
    windshield.position.set(1.16, 1.3, 0);
    windshield.rotation.z = -0.15; // Slanted
    vanGroup.add(windshield);

    // Side windows (Left & Right)
    const sideWindowGeo = new THREE.BoxGeometry(0.65, 0.45, 0.04);
    
    // Left front
    const winLF = new THREE.Mesh(sideWindowGeo, glassMaterial);
    winLF.position.set(0.6, 1.35, 0.78);
    vanGroup.add(winLF);

    // Left mid
    const winLM = new THREE.Mesh(sideWindowGeo, glassMaterial);
    winLM.position.set(-0.2, 1.35, 0.78);
    vanGroup.add(winLM);

    // Left rear
    const winLR = new THREE.Mesh(sideWindowGeo, glassMaterial);
    winLR.position.set(-1.0, 1.35, 0.78);
    vanGroup.add(winLR);

    // Right side window clones
    const winRF = winLF.clone();
    winRF.position.z = -0.78;
    vanGroup.add(winRF);

    const winRM = winLM.clone();
    winRM.position.z = -0.78;
    vanGroup.add(winRM);

    const winRR = winLR.clone();
    winRR.position.z = -0.78;
    vanGroup.add(winRR);

    // Back Window
    const backWindowGeo = new THREE.BoxGeometry(0.04, 0.55, 1.2);
    const backWindow = new THREE.Mesh(backWindowGeo, glassMaterial);
    backWindow.position.set(-1.66, 1.35, 0);
    vanGroup.add(backWindow);

    // Sub-part F: Front Grill & Chrome Bumpers
    const grillGeo = new THREE.BoxGeometry(0.05, 0.35, 1.2);
    const grill = new THREE.Mesh(grillGeo, trimMaterial);
    grill.position.set(1.86, 0.65, 0);
    vanGroup.add(grill);

    const frontBumperGeo = new THREE.BoxGeometry(0.12, 0.15, 1.7);
    const frontBumper = new THREE.Mesh(frontBumperGeo, metalMaterial);
    frontBumper.position.set(1.85, 0.25, 0);
    vanGroup.add(frontBumper);

    const backBumper = frontBumper.clone();
    backBumper.position.set(-1.8, 0.25, 0);
    vanGroup.add(backBumper);

    // Sub-part G: Headlights & Volumetric Light Beam
    const lightGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.05, 16);
    const lightL = new THREE.Mesh(lightGeo, new THREE.MeshBasicMaterial({ color: 0xffffff }));
    lightL.rotation.z = Math.PI / 2;
    lightL.position.set(1.85, 0.65, 0.5);
    vanGroup.add(lightL);

    const lightR = lightL.clone();
    lightR.position.z = -0.5;
    vanGroup.add(lightR);

    // Spotlight beams stretching forward to showcase advanced lighting
    const beamGeo = new THREE.ConeGeometry(0.6, 3, 16, 1, true);
    const beamMaterial = new THREE.MeshBasicMaterial({
      color: 0xfff3cc,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    
    const beamL = new THREE.Mesh(beamGeo, beamMaterial);
    beamL.rotation.z = -Math.PI / 2;
    beamL.position.set(3.35, 0.65, 0.5);
    vanGroup.add(beamL);

    const beamR = beamL.clone();
    beamR.position.z = -0.5;
    vanGroup.add(beamR);

    // Sub-part H: Wheels (Rotating Cylinders with Hubcaps)
    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 24);
    wheelGeo.rotateX(Math.PI / 2); // Cylinder alignment
    
    const hubGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.26, 12);
    hubGeo.rotateX(Math.PI / 2);

    const createWheelMesh = () => {
      const wGroup = new THREE.Group();
      const tire = new THREE.Mesh(wheelGeo, wheelMaterial);
      tire.castShadow = true;
      const hubcap = new THREE.Mesh(hubGeo, hubcapMaterial);
      
      wGroup.add(tire);
      wGroup.add(hubcap);
      return wGroup;
    };

    const wheelFL = createWheelMesh();
    wheelFL.position.set(1.0, 0.32, 0.84);
    vanGroup.add(wheelFL);

    const wheelFR = createWheelMesh();
    wheelFR.position.set(1.0, 0.32, -0.84);
    vanGroup.add(wheelFR);

    const wheelRL = createWheelMesh();
    wheelRL.position.set(-1.0, 0.32, 0.84);
    vanGroup.add(wheelRL);

    const wheelRR = createWheelMesh();
    wheelRR.position.set(-1.0, 0.32, -0.84);
    vanGroup.add(wheelRR);

    const wheels = [wheelFL, wheelFR, wheelRL, wheelRR];

    // 4. Glowing Scrolling Road Grid (Vector theme)
    const roadGroup = new THREE.Group();
    scene.add(roadGroup);

    // Dark tarmac plane
    const tarmacGeo = new THREE.PlaneGeometry(30, 8);
    const tarmacMaterial = new THREE.MeshStandardMaterial({
      color: 0x4f200d, // Dark brand coffee color
      roughness: 0.85,
    });
    const tarmac = new THREE.Mesh(tarmacGeo, tarmacMaterial);
    tarmac.rotation.x = -Math.PI / 2;
    tarmac.position.y = 0;
    tarmac.receiveShadow = true;
    roadGroup.add(tarmac);

    // Neon glowing grid lines on tarmac
    const gridCount = 20;
    const gridLines: THREE.Mesh[] = [];
    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0xff8400, // Glowing orange line
      transparent: true,
      opacity: 0.18,
    });

    const gridLineGeo = new THREE.PlaneGeometry(0.04, 8);
    for (let i = 0; i < gridCount; i++) {
      const line = new THREE.Mesh(gridLineGeo, gridMaterial);
      line.rotation.x = -Math.PI / 2;
      line.position.set((i - gridCount/2) * 2, 0.01, 0);
      roadGroup.add(line);
      gridLines.push(line);
    }

    // Side glowing white lines (curbs)
    const curbLeftGeo = new THREE.PlaneGeometry(30, 0.08);
    const curbMaterial = new THREE.MeshBasicMaterial({
      color: 0xffd93d, // Yellow curbs
      transparent: true,
      opacity: 0.3,
    });

    const curbL = new THREE.Mesh(curbLeftGeo, curbMaterial);
    curbL.rotation.x = -Math.PI / 2;
    curbL.position.set(0, 0.01, 2.5);
    roadGroup.add(curbL);

    const curbR = curbL.clone();
    curbR.position.z = -2.5;
    roadGroup.add(curbR);

    // 5. Interactive Mouse Parallax Coordinates
    const targetRotation = { x: 0, y: 0 };
    const currentRotation = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1 to 1
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1; // -1 to 1
      
      // Target camera adjustments (subtle)
      targetRotation.y = x * 0.3;
      targetRotation.x = y * 0.15;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // 6. RequestAnimationFrame Render Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const speed = speedRef.current; // Read actual speed (e.g. 0 to 45)

      // A. Scroll the road grid lines backwards to simulate movement!
      if (speed > 0) {
        const scrollAmount = (speed * 0.15) * delta;
        gridLines.forEach((line) => {
          line.position.x -= scrollAmount;
          if (line.position.x < -15) {
            line.position.x += 20; // Recycle line to front
          }
        });

        // Spin wheels based on traveling speed
        const spinSpeed = (speed * 0.3) * delta;
        wheels.forEach((w) => {
          w.rotation.z -= spinSpeed;
        });

        // Add a gorgeous vertical sinusoidal body suspension bounce!
        const elapsed = clock.getElapsedTime();
        vanGroup.position.y = Math.sin(elapsed * 18) * 0.02;
        // Subtle forward-backward rocking based on road bumps
        vanGroup.rotation.z = Math.cos(elapsed * 12) * 0.006;
      } else {
        // Idle breathing effect
        const elapsed = clock.getElapsedTime();
        vanGroup.position.y = Math.sin(elapsed * 2) * 0.008;
        vanGroup.rotation.z = 0;
      }

      // B. Dampened Camera / Parallax interpolation for smooth tracking
      currentRotation.x += (targetRotation.x - currentRotation.x) * 0.08;
      currentRotation.y += (targetRotation.y - currentRotation.y) * 0.08;

      // Adjust camera positioning slightly based on cursor
      camera.position.x = 7 + currentRotation.y * 3;
      camera.position.y = 4 + currentRotation.x * 2;
      camera.lookAt(0, 0.5, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 7. Handle Resize
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // Clean up
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[300px] md:min-h-[480px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#4F200D]/5 via-transparent to-[#FF8400]/5 flex items-center justify-center">
      {/* 3D Canvas Anchor */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Speedometer Tag HUD */}
      <div className="absolute bottom-6 right-6 flex items-center gap-3 bg-[#4F200D] border border-[#FF8400]/30 px-5 py-3 rounded-2xl shadow-xl backdrop-blur-md z-10 transition-all duration-300">
        <div className="flex h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
        <div className="flex flex-col">
          <span className="text-2xs font-extrabold tracking-widest text-[#F6F1E9]/60 uppercase">
            3D Engine State
          </span>
          <span className="text-sm font-black text-white">
            {simulationState === "running" ? `${vanSpeed} KM/H` : "ENG_IDLE"}
          </span>
        </div>
      </div>

      {/* 3D Depth Glowing shadow overlays */}
      <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-[#4F200D]/5 rounded-2xl" />
    </div>
  );
}
