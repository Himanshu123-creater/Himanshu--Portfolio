import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  prefersReducedMotion: boolean;
}

export function HeroCanvas({ prefersReducedMotion }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Group holding the abstract 3D metallic sphere assembly
    const sphereGroup = new THREE.Group();
    const getSphereTransform = (w: number) => {
      if (w >= 1024) {
        return { x: 2.05, y: 0.02, scale: 0.86 };
      }
      if (w >= 768) {
        return { x: 0, y: 0.65, scale: 0.66 };
      }
      return { x: 0, y: 0.9, scale: 0.48 };
    };
    const initialTransform = getSphereTransform(width);
    sphereGroup.position.set(initialTransform.x, initialTransform.y, 0);
    sphereGroup.scale.setScalar(initialTransform.scale);
    scene.add(sphereGroup);

    // Core dark metallic sphere
    const coreGeometry = new THREE.IcosahedronGeometry(1.48, 5);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#12141c'),
      metalness: 0.94,
      roughness: 0.2,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      reflectivity: 1.0,
    });
    const coreSphere = new THREE.Mesh(coreGeometry, coreMaterial);
    sphereGroup.add(coreSphere);

    // Subtle geodesic wireframe cage
    const cageGeometry = new THREE.IcosahedronGeometry(1.74, 2);
    const cageMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#DC143C'),
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const cageSphere = new THREE.Mesh(cageGeometry, cageMaterial);
    sphereGroup.add(cageSphere);

    // Thin crimson orbital ring
    const ringGeometry = new THREE.TorusGeometry(2.18, 0.008, 16, 120);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#DC143C'),
      transparent: true,
      opacity: 0.45,
    });
    const orbitalRing = new THREE.Mesh(ringGeometry, ringMaterial);
    orbitalRing.rotation.x = Math.PI * 0.38;
    orbitalRing.rotation.y = -Math.PI * 0.16;
    sphereGroup.add(orbitalRing);

    // Floating digital particles
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const crimsonColor = new THREE.Color('#DC143C');
    const silverColor = new THREE.Color('#cbd5e1');

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 4.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.0;

      const isCrimson = Math.random() < 0.24;
      const c = isCrimson ? crimsonColor : silverColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.032,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Cinematic lighting setup
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.25);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#e2e8f0', 2.2);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const crimsonRimLight = new THREE.PointLight('#DC143C', 22, 16);
    crimsonRimLight.position.set(3.4, -2.2, 2.8);
    scene.add(crimsonRimLight);

    const crimsonBackLight = new THREE.PointLight('#DC143C', 14, 14);
    crimsonBackLight.position.set(-2.5, 2.4, -2.8);
    scene.add(crimsonBackLight);

    const coolFillLight = new THREE.DirectionalLight('#64748b', 0.65);
    coolFillLight.position.set(-4, -2, 2);
    scene.add(coolFillLight);

    // Pointer parallax state
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || window.innerHeight;
      const transform = getSphereTransform(newWidth);

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      sphereGroup.position.set(transform.x, transform.y, 0);
      sphereGroup.scale.setScalar(transform.scale);

      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('resize', handleResize);

    // Render static frame if reduced motion is preferred
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        coreGeometry.dispose();
        coreMaterial.dispose();
        cageGeometry.dispose();
        cageMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        particleGeometry.dispose();
        particleMaterial.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    }

    let animationFrameId = 0;
    let isInViewport = true;
    const clock = new THREE.Clock();

    const stopLoop = () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    };

    const animate = () => {
      if (!isInViewport || document.visibilityState === 'hidden') {
        animationFrameId = 0;
        return;
      }
      animationFrameId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;

      coreSphere.rotation.y = elapsed * 0.14 + pointer.x * 0.25;
      coreSphere.rotation.x = elapsed * 0.07 + pointer.y * 0.2;

      cageSphere.rotation.y = -elapsed * 0.1 + pointer.x * 0.3;
      cageSphere.rotation.z = elapsed * 0.05;

      orbitalRing.rotation.z = elapsed * 0.18;

      const baseTransform = getSphereTransform(window.innerWidth);
      sphereGroup.position.y = baseTransform.y + Math.sin(elapsed * 0.8) * 0.06;

      particles.rotation.y = elapsed * 0.03 + pointer.x * 0.08;
      particles.rotation.x = pointer.y * 0.05;

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!animationFrameId && isInViewport && document.visibilityState === 'visible') {
        clock.getDelta();
        animate();
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              isInViewport = entry.isIntersecting;
              if (isInViewport) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer) {
      observer.observe(container);
    }

    startLoop();

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      coreGeometry.dispose();
      coreMaterial.dispose();
      cageGeometry.dispose();
      cageMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}

export default HeroCanvas;
