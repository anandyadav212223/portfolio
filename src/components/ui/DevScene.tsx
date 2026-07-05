'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Rotating wireframe geometric form rendered with plain Three.js (no
 * @react-three/fiber — see README for why: a confirmed Next.js 15 + R3F
 * reconciler incompatibility). A subtle, code/geometry-themed accent for a
 * developer portfolio.
 */
export function DevScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(3.4, 0.6, 4.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();

    // outer icosahedron wireframe
    const outerGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const outerEdges = new THREE.EdgesGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({ color: '#6ea8ff', transparent: true, opacity: 0.5 });
    const outer = new THREE.LineSegments(outerEdges, outerMat);
    group.add(outer);

    // inner smaller icosahedron, contrasting color, counter-rotating
    const innerGeo = new THREE.IcosahedronGeometry(0.9, 0);
    const innerEdges = new THREE.EdgesGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({ color: '#c4a8ff', transparent: true, opacity: 0.6 });
    const inner = new THREE.LineSegments(innerEdges, innerMat);
    group.add(inner);

    scene.add(group);
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    let raf = 0;
    let lastTime = performance.now();
    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;
      outer.rotation.y += delta * 0.12;
      outer.rotation.x += delta * 0.04;
      inner.rotation.y -= delta * 0.18;
      inner.rotation.x -= delta * 0.06;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(raf);
      outerGeo.dispose();
      outerEdges.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerEdges.dispose();
      innerMat.dispose();
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full" />;
}
