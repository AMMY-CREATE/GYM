import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const HeroBackgroundThree = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Setup Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    // Setup Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create Particles
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 300;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

      velocities[i * 3] = (Math.random() - 0.5) * 0.5;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.5;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xef4444,
      size: 0.5,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current = particles;

    // Add Some Geometric Shapes
    const geometries = [
      { type: 'box', size: [20, 20, 20] },
      { type: 'sphere', radius: 15 },
      { type: 'octahedron', radius: 12 },
    ];

    geometries.forEach((geo, idx) => {
      let geometry;
      if (geo.type === 'box') {
        geometry = new THREE.BoxGeometry(...geo.size);
      } else if (geo.type === 'sphere') {
        geometry = new THREE.IcosahedronGeometry(geo.radius, 4);
      } else {
        geometry = new THREE.OctahedronGeometry(geo.radius);
      }

      const material = new THREE.MeshPhongMaterial({
        color: 0xef4444,
        emissive: 0xff0000,
        wireframe: true,
        transparent: true,
        opacity: 0.1,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        (idx - 1) * 40,
        Math.sin(idx) * 30,
        -50 + idx * 20
      );
      mesh.rotation.set(idx * 0.5, idx * 0.3, idx * 0.2);

      scene.add(mesh);
    });

    // Animation Loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Update particles
      const positionAttribute = particles.geometry.getAttribute('position');
      const velocityAttribute = particles.geometry.getAttribute('velocity');
      const positions = positionAttribute.array;
      const velocities = velocityAttribute.array;

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] += velocities[i * 3];
        positions[i * 3 + 1] += velocities[i * 3 + 1];
        positions[i * 3 + 2] += velocities[i * 3 + 2];

        // Bounce particles
        if (Math.abs(positions[i * 3]) > 50) velocities[i * 3] *= -1;
        if (Math.abs(positions[i * 3 + 1]) > 50) velocities[i * 3 + 1] *= -1;
        if (Math.abs(positions[i * 3 + 2]) > 50) velocities[i * 3 + 2] *= -1;
      }

      positionAttribute.needsUpdate = true;

      // Rotate geometric shapes
      scene.children.forEach((child) => {
        if (child instanceof THREE.Mesh) {
          child.rotation.x += 0.0003;
          child.rotation.y += 0.0005;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} style={{ position: 'absolute', inset: 0 }} />;
};
