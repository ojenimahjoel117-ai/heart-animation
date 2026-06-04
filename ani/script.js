const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("canvas"),
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

camera.position.z = 60;

const particles = [];
const particleCount = 2000;

const geometry = new THREE.SphereGeometry(0.15, 8, 8);
const material = new THREE.MeshBasicMaterial({
    color: 0xff69b4
});

function heart(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    return { x, y };
}

for (let i = 0; i < particleCount; i++) {

    const particle = new THREE.Mesh(
        geometry,
        material.clone()
    );

    const t = Math.random() * Math.PI * 2;

    const point = heart(t);

    const targetX = point.x * 2;
    const targetY = point.y * 2;

    particle.position.set(
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200,
        (Math.random() - 0.5) * 200
    );

    scene.add(particle);
    particles.push(particle);

    gsap.to(particle.position, {
        x: targetX,
        y: targetY,
        z: 0,
        duration: Math.random() * 3 + 2,
        ease: "power2.out"
    });
}

function pulse() {
    particles.forEach((particle) => {
        gsap.to(particle.scale, {
            x: 1.5,
            y: 1.5,
            z: 1.5,
            duration: 1,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut"
        });
    });

    setTimeout(pulse, 2000);
}

pulse();

function animate() {
    requestAnimationFrame(animate);

    scene.rotation.y += 0.002;

    renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {

    camera.aspect =
        window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
        window.innerWidth,
        window.innerHeight
    );
});