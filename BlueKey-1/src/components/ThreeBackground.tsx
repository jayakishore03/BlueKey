import React, { useEffect, useRef } from 'react';
import { loadThree } from '../lib/three/loadThree';

const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let renderer: any;
    let scene: any;
    let camera: any;
    let mesh: any;

    let cleanup = () => {};

    if (!containerRef.current) return;

    loadThree().then((THREE) => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const height = containerRef.current.clientHeight;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.position = 'absolute';
      renderer.domElement.style.inset = '0';
      renderer.domElement.style.pointerEvents = 'none';
      containerRef.current.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 6;

      const geometry = new THREE.IcosahedronGeometry(2.2, 1);
      const material = new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        roughness: 0.35,
        metalness: 0.15,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });
      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const light1 = new THREE.DirectionalLight(0xffffff, 1);
      light1.position.set(5, 5, 5);
      scene.add(light1);

      const light2 = new THREE.AmbientLight(0xffffff, 0.5);
      scene.add(light2);

      const onResize = () => {
        if (!containerRef.current) return;
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      const animate = () => {
        rafRef.current = requestAnimationFrame(animate);
        mesh.rotation.x += 0.002;
        mesh.rotation.y += 0.0015;
        renderer.render(scene, camera);
      };
      animate();

      cleanup = () => {
        window.removeEventListener('resize', onResize);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement && renderer.domElement.parentElement) {
            renderer.domElement.parentElement.removeChild(renderer.domElement);
          }
        }
        if (geometry) geometry.dispose();
        if (material) material.dispose();
      };
    });

    return () => cleanup();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={containerRef} className="absolute inset-0" />
    </div>
  );
};

export default ThreeBackground;


