
// 3D Oyun Başlangıcı
let gameActive = false;
let greenLight = false;
let playerZ = -40;
let statusDiv = document.getElementById('status');
let startBtn = document.getElementById('start-btn');

// Three.js sahne kurulumları
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, 600/300, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById('game-area').appendChild(renderer.domElement);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Zemin
const groundGeometry = new THREE.BoxGeometry(20, 0.5, 80);
const groundMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.position.y = -1;
scene.add(ground);

// Oyuncu (insan modeli)
const playerGroup = new THREE.Group();
// Kafa
const playerHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0xffdbac })
);
playerHead.position.y = 2.1;
playerGroup.add(playerHead);
// Gövde
const playerBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 1.2, 32),
    new THREE.MeshPhongMaterial({ color: 0x2980b9 })
);
playerBody.position.y = 1.2;
playerGroup.add(playerBody);
// Sol bacak
const playerLegL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 1, 16),
    new THREE.MeshPhongMaterial({ color: 0x7f8c8d })
);
playerLegL.position.set(-0.22, 0.2, 0);
playerGroup.add(playerLegL);
// Sağ bacak
const playerLegR = playerLegL.clone();
playerLegR.position.x = 0.22;
playerGroup.add(playerLegR);
// Sol kol
const playerArmL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.13, 0.9, 16),
    new THREE.MeshPhongMaterial({ color: 0xffdbac })
);
playerArmL.position.set(-0.6, 1.5, 0);
playerArmL.rotation.z = Math.PI / 8;
playerGroup.add(playerArmL);
// Sağ kol
const playerArmR = playerArmL.clone();
playerArmR.position.x = 0.6;
playerArmR.rotation.z = -Math.PI / 8;
playerGroup.add(playerArmR);
playerGroup.position.set(0, 0, playerZ);
scene.add(playerGroup);

// Bebek (Squid Game bebek modeli)
const dollGroup = new THREE.Group();
// Kafa
const dollHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 32, 32),
    new THREE.MeshPhongMaterial({ color: 0xffe0bd })
);
dollHead.position.y = 3.2;
dollGroup.add(dollHead);
// Saç
const dollHair = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 32, 32, 0, Math.PI),
    new THREE.MeshPhongMaterial({ color: 0x6e4c1b })
);
dollHair.position.y = 3.5;
dollGroup.add(dollHair);
// Gövde
const dollBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.7, 1.6, 32),
    new THREE.MeshPhongMaterial({ color: 0xffa500 })
);
dollBody.position.y = 2.2;
dollGroup.add(dollBody);
// Elbise
const dollDress = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 1.1, 1.2, 32),
    new THREE.MeshPhongMaterial({ color: 0xff6347 })
);
dollDress.position.y = 1.1;
dollGroup.add(dollDress);
// Sol bacak
const dollLegL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 1, 16),
    new THREE.MeshPhongMaterial({ color: 0xffe0bd })
);
dollLegL.position.set(-0.22, 0.2, 0);
dollGroup.add(dollLegL);
// Sağ bacak
const dollLegR = dollLegL.clone();
dollLegR.position.x = 0.22;
dollGroup.add(dollLegR);
// Bebek daha ileriye taşındı
dollGroup.position.set(0, 0.5, 40);
scene.add(dollGroup);

// Işıklar
const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// Kamerayı yandan konumlandır
// Kamerayı daha uzaktan ve yandan konumlandır
camera.position.set(35, 12, 0);
camera.lookAt(0, 0, 0);

function setStatus(msg) {
    statusDiv.textContent = msg;
}

function startGame() {
    gameActive = true;
    playerZ = -10;
    playerGroup.position.z = playerZ;
    startBtn.disabled = true;
    setStatus('Hazır mısın?');
    nextLight();
}

function nextLight() {
    greenLight = Math.random() > 0.5;
    if (greenLight) {
        setStatus('Yeşil Işık! Harekete geç!');
        dollHead.material.color.set(0x00ff00);
    } else {
        setStatus('Kırmızı Işık! Dur!');
        dollHead.material.color.set(0xff0000);
    }
    setTimeout(() => {
        if (gameActive) nextLight();
    }, 1200 + Math.random() * 1000);
}

function movePlayer() {
    if (!gameActive) return;
    if (!greenLight) {
        setStatus('Kırmızı Işıkta hareket ettin! Kaybettin.');
        gameActive = false;
        startBtn.disabled = false;
        return;
    }
    playerZ += 2;
    playerGroup.position.z = playerZ;
    if (playerZ >= 40) {
        setStatus('Kazandın!');
        gameActive = false;
        startBtn.disabled = false;
    }
}


// Klavye ile hareket
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        movePlayer();
    }
});

// Mouse tıklaması veya dokunma ile hareket
renderer.domElement.addEventListener('mousedown', movePlayer);
renderer.domElement.addEventListener('touchstart', movePlayer);

startBtn.addEventListener('click', startGame);

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();
