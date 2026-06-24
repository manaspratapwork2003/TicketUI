/**
 * Three.js background — particles, network nodes, floating geometry
 */
(function initScene() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 8;

  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const dir = new THREE.DirectionalLight(0xffffff, 0.3);
  dir.position.set(5, 5, 5);
  scene.add(dir);

  if (!reducedMotion) {
    // Particles
    const COUNT = 600;
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      velocities[i * 3] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.002;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        size: 0.025,
        color: 0x6366f1,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    );
    scene.add(particles);

    // Network nodes
    const NODE_COUNT = 24;
    const nodePositions = [];
    const networkGroup = new THREE.Group();
    for (let i = 0; i < NODE_COUNT; i++) {
      const pos = new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 8 - 2,
      );
      nodePositions.push(pos);
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.5 }),
      );
      sphere.position.copy(pos);
      networkGroup.add(sphere);
    }
    const linePoints = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 4.5) {
          linePoints.push(nodePositions[i], nodePositions[j]);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    networkGroup.add(
      new THREE.LineSegments(
        lineGeo,
        new THREE.LineBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.12 }),
      ),
    );
    scene.add(networkGroup);

    // Floating geometry
    const shapes = [
      { geo: new THREE.IcosahedronGeometry(1, 0), pos: [-4, 2, -6], scale: 1.2, speed: 0.003 },
      { geo: new THREE.TorusGeometry(0.8, 0.25, 8, 16), pos: [5, -1, -8], scale: 0.8, speed: -0.004 },
      { geo: new THREE.IcosahedronGeometry(1, 0), pos: [0, -3, -5], scale: 1.5, speed: 0.002 },
    ];
    const geoGroup = new THREE.Group();
    shapes.forEach((s) => {
      const mesh = new THREE.Mesh(
        s.geo,
        new THREE.MeshStandardMaterial({ color: 0x6366f1, transparent: true, opacity: 0.06, wireframe: true }),
      );
      mesh.position.set(...s.pos);
      mesh.scale.setScalar(s.scale);
      mesh.userData.speed = s.speed;
      geoGroup.add(mesh);
    });
    scene.add(geoGroup);

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const posAttr = particleGeo.attributes.position;
      for (let i = 0; i < COUNT; i++) {
        posAttr.array[i * 3] += velocities[i * 3];
        posAttr.array[i * 3 + 1] += velocities[i * 3 + 1];
        posAttr.array[i * 3 + 2] += velocities[i * 3 + 2];
        for (let j = 0; j < 3; j++) {
          const idx = i * 3 + j;
          if (Math.abs(posAttr.array[idx]) > 10) velocities[idx] *= -1;
        }
      }
      posAttr.needsUpdate = true;
      particles.rotation.y += 0.0003;
      networkGroup.rotation.y = t * 0.02;

      geoGroup.children.forEach((child) => {
        child.rotation.x = t * (child.userData.speed * 10);
        child.rotation.y = t * (child.userData.speed * 15);
      });

      renderer.render(scene, camera);
    }
    animate();
  } else {
    renderer.render(scene, camera);
  }

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
