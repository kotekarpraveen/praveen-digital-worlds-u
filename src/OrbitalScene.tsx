import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function OrbitalScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      element.classList.add("webgl-unavailable");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const initialWidth = Math.max(1, element.clientWidth);
    const initialHeight = Math.max(1, element.clientHeight);
    renderer.setSize(initialWidth, initialHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0, 8);
    scene.add(new THREE.AmbientLight(0xd8cbb2, 1.15));
    const key = new THREE.PointLight(0xb39a6b, 25, 20);
    key.position.set(3, 3, 4);
    scene.add(key);
    const rim = new THREE.PointLight(0xbd684a, 14, 18);
    rim.position.set(-4, -2, -1);
    scene.add(rim);

    const sculpture = new THREE.Group();
    scene.add(sculpture);
    const geometry = new THREE.IcosahedronGeometry(1.22, 1);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x9a907d, metalness: 0.68, roughness: 0.34,
      clearcoat: 0.8, clearcoatRoughness: 0.18, flatShading: true,
    });
    const core = new THREE.Mesh(geometry, material);
    sculpture.add(core);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.29, 1),
      new THREE.MeshBasicMaterial({ color: 0xd8cbb2, wireframe: true, transparent: true, opacity: 0.13 }),
    );
    sculpture.add(wire);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xb39a6b, transparent: true, opacity: 0.38 });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.006, 8, 180), ringMaterial);
    ringA.rotation.set(0.9, 0.3, -0.45);
    sculpture.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.004, 8, 180), new THREE.MeshBasicMaterial({ color: 0xbd684a, transparent: true, opacity: 0.28 }));
    ringB.rotation.set(1.2, -0.55, 0.65);
    sculpture.add(ringB);

    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 64;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.4 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particlesGeometry, new THREE.PointsMaterial({ color: 0x879080, size: 0.014, transparent: true, opacity: 0.36 }));
    scene.add(particles);

    const pointer = new THREE.Vector2(0, 0);
    const onPointer = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = -((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    element.addEventListener("pointermove", onPointer, { passive: true });
    const resize = new ResizeObserver(() => {
      const width = element.clientWidth;
      const height = element.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    resize.observe(element);

    let frame = 0;
    let raf = 0;
    const render = () => {
      frame += 1;
      if (!reducedMotion) {
        sculpture.rotation.y += 0.0028;
        sculpture.rotation.x += (pointer.y * 0.13 - sculpture.rotation.x) * 0.018;
        sculpture.rotation.z += (pointer.x * 0.08 - sculpture.rotation.z) * 0.018;
        particles.rotation.y -= 0.00035;
        ringA.rotation.z += 0.0008;
        ringB.rotation.x -= 0.0005;
      }
      renderer.render(scene, camera);
      if (!reducedMotion || frame < 2) raf = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(raf);
      resize.disconnect();
      element.removeEventListener("pointermove", onPointer);
      geometry.dispose(); material.dispose(); wire.geometry.dispose();
      (wire.material as THREE.Material).dispose();
      ringA.geometry.dispose(); ringMaterial.dispose();
      ringB.geometry.dispose(); (ringB.material as THREE.Material).dispose();
      particlesGeometry.dispose(); (particles.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="orbital-canvas" ref={host} aria-hidden="true" />;
}
