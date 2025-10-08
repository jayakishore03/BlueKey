import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Play, Ruler } from 'lucide-react';
import ContactModal from './ContactModal';
import { MotionReveal } from '../lib/motion';
import { Suspense, useEffect, useRef } from 'react';
import { loadThree } from '../lib/three/loadThree';

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  video?: string;
  estimatedSize: string;
  productCount?: number;
}

interface CategoryCardProps {
  category: Category;
}

const ThreeCardHover: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let renderer: any;
    let scene: any;
    let camera: any;
    let particleSystem: any;
    let geometry: any;
    let material: any;

    if (!mountRef.current) return;

    loadThree().then((THREE) => {
      if (!mountRef.current) return;
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.domElement.style.position = 'absolute';
      renderer.domElement.style.inset = '0';
      renderer.domElement.style.pointerEvents = 'none';
      mountRef.current.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 3.2;

      geometry = new THREE.BufferGeometry();
      const count = 200;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count * 3; i++) positions[i] = (Math.random() - 0.5) * 1.8;
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      material = new THREE.PointsMaterial({ color: 0xffffff, size: 0.02, transparent: true, opacity: 0.7 });
      particleSystem = new THREE.Points(geometry, material);
      scene.add(particleSystem);

      const animate = () => {
        rafRef.current = requestAnimationFrame(animate);
        particleSystem.rotation.y += 0.002;
        particleSystem.rotation.x += 0.001;
        renderer.render(scene, camera);
      };
      animate();
    });

    return () => {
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
  }, []);

  return <div ref={mountRef} className="absolute inset-0" />;
};

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <>
      <MotionReveal effect="fade-up">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
        <Link to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}>
          <div className="relative">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ThreeCardHover />
              </div>
              {category.video && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-blue-900 ml-1" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </Link>
        
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-3">{category.name}</h3>
          <p className="text-gray-600 mb-4 leading-relaxed">{category.description}</p>
          
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
              {category.productCount || 0} designs
            </span>
          </div>
          
          <button
            onClick={() => setIsContactModalOpen(true)}
            className="w-full px-6 py-3 bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-lg transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contact for Quick Support</span>
          </button>
        </div>
        </div>
      </MotionReveal>
      
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        category={category.name}
      />
    </>
  );
};

export default CategoryCard;