import * as THREE from 'https://unpkg.com/three@0.162.0/build/three.module.js';

const products = [
  { id: 'p1', name: 'Organic Bananas', price: 2.9, category: 'Fruits & Veg', description: 'Sweet ripe bananas.', color: '#f5d86c' },
  { id: 'p2', name: 'Red Apples', price: 3.4, category: 'Fruits & Veg', description: 'Crisp and juicy.', color: '#ff5f6d' },
  { id: 'p3', name: 'Avocado Pack', price: 4.7, category: 'Fruits & Veg', description: 'Ready-to-eat avocados.', color: '#8db061' },
  { id: 'p4', name: 'Cherry Tomatoes', price: 2.6, category: 'Fruits & Veg', description: 'Snack-size tomatoes.', color: '#fe7f6f' },
  { id: 'p5', name: 'Fresh Lettuce', price: 1.9, category: 'Fruits & Veg', description: 'Crunchy green lettuce.', color: '#79c36a' },

  { id: 'p6', name: 'Whole Milk', price: 2.5, category: 'Dairy', description: '1L fresh milk.', color: '#e6f0ff' },
  { id: 'p7', name: 'Greek Yogurt', price: 3.1, category: 'Dairy', description: 'High-protein yogurt cup.', color: '#d0e3f7' },
  { id: 'p8', name: 'Cheddar Cheese', price: 5.8, category: 'Dairy', description: 'Aged cheddar block.', color: '#ffcb66' },
  { id: 'p9', name: 'Butter', price: 2.2, category: 'Dairy', description: 'Creamy unsalted butter.', color: '#ffe18f' },
  { id: 'p10', name: 'Cottage Cheese', price: 3.6, category: 'Dairy', description: 'Soft white cheese.', color: '#f0f4ff' },

  { id: 'p11', name: 'Sea Salt Chips', price: 2.7, category: 'Snacks', description: 'Crispy potato chips.', color: '#efc671' },
  { id: 'p12', name: 'Chocolate Cookies', price: 3.2, category: 'Snacks', description: 'Rich cocoa cookies.', color: '#9c6c58' },
  { id: 'p13', name: 'Protein Bar', price: 1.8, category: 'Snacks', description: 'Peanut caramel bar.', color: '#d89657' },
  { id: 'p14', name: 'Mixed Nuts', price: 4.5, category: 'Snacks', description: 'Roasted nut blend.', color: '#b89066' },
  { id: 'p15', name: 'Popcorn', price: 2.1, category: 'Snacks', description: 'Light butter flavor.', color: '#f3dd9f' },

  { id: 'p16', name: 'Sparkling Water', price: 1.4, category: 'Drinks', description: 'Zero calorie bubbles.', color: '#b7d8ff' },
  { id: 'p17', name: 'Orange Juice', price: 3.9, category: 'Drinks', description: '100% squeezed juice.', color: '#ffb058' },
  { id: 'p18', name: 'Cold Brew Coffee', price: 2.9, category: 'Drinks', description: 'Smooth arabica blend.', color: '#8b6b4d' },
  { id: 'p19', name: 'Green Tea', price: 2.4, category: 'Drinks', description: 'Refreshing tea bottle.', color: '#a4d98c' },
  { id: 'p20', name: 'Energy Drink', price: 2.6, category: 'Drinks', description: 'Citrus performance boost.', color: '#8eb6ff' },

  { id: 'p21', name: 'Sourdough Loaf', price: 4.1, category: 'Bakery', description: 'Fresh daily baked loaf.', color: '#d9a972' },
  { id: 'p22', name: 'Croissant 2-Pack', price: 3.3, category: 'Bakery', description: 'Buttery flaky croissants.', color: '#e7c08b' },
  { id: 'p23', name: 'Blueberry Muffin', price: 2.8, category: 'Bakery', description: 'Soft muffin with berries.', color: '#b18ac4' },
  { id: 'p24', name: 'Bagel Mix', price: 3.7, category: 'Bakery', description: 'Sesame + plain bagels.', color: '#d8b17e' },
  { id: 'p25', name: 'Cinnamon Roll', price: 2.9, category: 'Bakery', description: 'Warm sweet pastry.', color: '#c28c6f' },
];

const categoryZones = [
  { name: 'Fruits & Veg', x: -11, z: -6, color: '#3ebf7c' },
  { name: 'Dairy', x: -3.5, z: -6, color: '#9fc7ff' },
  { name: 'Snacks', x: 4, z: -6, color: '#e7ac65' },
  { name: 'Drinks', x: 11.5, z: -6, color: '#5db9ff' },
  { name: 'Bakery', x: 0, z: 4.8, color: '#d39b73' },
];

const state = { cart: {}, selected: null, objects: [], yaw: 0, pitch: 0, controlsEnabled: false, keys: {} };

const sceneEl = document.getElementById('scene');
const landing = document.getElementById('landing');
const enterBtn = document.getElementById('enter-store');
const cartItemsEl = document.getElementById('cart-items');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const openCheckoutTopBtn = document.getElementById('open-checkout');
const checkoutModal = document.getElementById('checkout-modal');
const closeCheckoutModalBtn = document.getElementById('close-checkout-modal');
const checkoutList = document.getElementById('checkout-list');
const checkoutTotalPriceEl = document.getElementById('checkout-total-price');
const checkoutForm = document.getElementById('checkout-form');
const checkoutMsg = document.getElementById('checkout-message');
const productModal = document.getElementById('product-modal');
const closeProductModalBtn = document.getElementById('close-product-modal');
const addToCartBtn = document.getElementById('add-to-cart');

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
sceneEl.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#0a1120');
scene.fog = new THREE.Fog('#0a1120', 26, 54);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 120);
camera.position.set(0, 1.7, 12);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

const hemi = new THREE.HemisphereLight('#d2e5ff', '#233349', 0.95);
scene.add(hemi);
const dirLight = new THREE.DirectionalLight('#ffffff', 0.8);
dirLight.position.set(12, 16, 6);
dirLight.castShadow = true;
scene.add(dirLight);

function buildStore() {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 28),
    new THREE.MeshStandardMaterial({ color: '#16233c', roughness: 0.86, metalness: 0.1 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: '#131e34' });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(40, 8, 0.4), wallMat);
  backWall.position.set(0, 4, -14);
  scene.add(backWall);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 8, 28), wallMat);
  leftWall.position.set(-20, 4, 0);
  scene.add(leftWall);
  const rightWall = leftWall.clone();
  rightWall.position.x = 20;
  scene.add(rightWall);

  categoryZones.forEach((zone) => {
    const shelf = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({ color: '#2b374c', roughness: 0.44 });
    const boardMat = new THREE.MeshStandardMaterial({ color: '#7387ad', roughness: 0.8 });

    const sideA = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.2, 1.2), frameMat);
    const sideB = sideA.clone();
    sideA.position.set(-1.6, 1.1, 0);
    sideB.position.set(1.6, 1.1, 0);
    shelf.add(sideA, sideB);

    for (let y = 0.5; y <= 1.9; y += 0.7) {
      const level = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.09, 1.15), boardMat);
      level.position.set(0, y, 0);
      shelf.add(level);
    }

    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.4, 0.12),
      new THREE.MeshStandardMaterial({ color: zone.color, emissive: zone.color, emissiveIntensity: 0.16 })
    );
    sign.position.set(0, 2.5, 0.52);
    shelf.add(sign);

    shelf.position.set(zone.x, 0, zone.z);
    scene.add(shelf);
  });
}

function addProducts() {
  const zoneLookup = Object.fromEntries(categoryZones.map((z) => [z.name, z]));
  const counts = {};

  products.forEach((product) => {
    counts[product.category] = (counts[product.category] || 0) + 1;
    const slot = counts[product.category] - 1;
    const row = Math.floor(slot / 2);
    const col = slot % 2;

    const zone = zoneLookup[product.category];
    const xOffset = col === 0 ? -0.8 : 0.8;
    const y = 0.75 + row * 0.7;
    const z = zone.name === 'Bakery' ? zone.z + (col === 0 ? -0.2 : 0.2) : zone.z + 0.1;

    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.48, 0.48),
      new THREE.MeshStandardMaterial({
        color: product.color,
        emissive: product.color,
        emissiveIntensity: 0.07,
        roughness: 0.45,
        metalness: 0.12,
      })
    );

    mesh.position.set(zone.x + xOffset, y, z);
    mesh.castShadow = true;
    mesh.userData.product = product;
    state.objects.push(mesh);
    scene.add(mesh);
  });
}

function setProductModal(product) {
  document.getElementById('product-name').textContent = product.name;
  document.getElementById('product-category').textContent = product.category;
  document.getElementById('product-description').textContent = product.description;
  document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
  const visual = document.getElementById('product-visual');
  visual.style.background = `radial-gradient(circle at 30% 20%, ${product.color}, #111f37)`;
}

function renderCart() {
  const items = Object.values(state.cart);
  cartItemsEl.innerHTML = '';

  if (items.length === 0) {
    cartItemsEl.innerHTML = '<p>Your cart is empty.</p>';
  } else {
    items.forEach(({ product, qty }) => {
      const item = document.createElement('div');
      item.className = 'cart-item';
      item.innerHTML = `
        <div class="cart-item-row"><strong>${product.name}</strong><span>$${(product.price * qty).toFixed(2)}</span></div>
        <div class="qty-row">
          <small>Qty: ${qty}</small>
          <div class="qty-controls">
            <button data-act="minus" data-id="${product.id}" class="ghost-btn">-</button>
            <button data-act="plus" data-id="${product.id}" class="ghost-btn">+</button>
            <button data-act="remove" data-id="${product.id}" class="ghost-btn">Remove</button>
          </div>
        </div>
      `;
      cartItemsEl.appendChild(item);
    });
  }

  const total = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  cartTotalPriceEl.textContent = `$${total.toFixed(2)}`;
  checkoutTotalPriceEl.textContent = `$${total.toFixed(2)}`;

  checkoutList.innerHTML = items
    .map((item) => `<div class="checkout-item"><span>${item.product.name} x${item.qty}</span><strong>$${(item.product.price * item.qty).toFixed(2)}</strong></div>`)
    .join('') || '<p>No items yet.</p>';
}

function addToCart(product) {
  if (!state.cart[product.id]) state.cart[product.id] = { product, qty: 0 };
  state.cart[product.id].qty += 1;
  renderCart();
}

function handleCartAction(e) {
  const target = e.target.closest('button[data-id]');
  if (!target) return;
  const { id, act } = target.dataset;
  const item = state.cart[id];
  if (!item) return;

  if (act === 'plus') item.qty += 1;
  if (act === 'minus') item.qty = Math.max(1, item.qty - 1);
  if (act === 'remove') delete state.cart[id];
  renderCart();
}

function clampPlayerPosition() {
  camera.position.x = THREE.MathUtils.clamp(camera.position.x, -18.5, 18.5);
  camera.position.z = THREE.MathUtils.clamp(camera.position.z, -12.5, 12.5);
  camera.position.y = 1.7;
}

function openModal(el) { el.classList.remove('hidden'); }
function closeModal(el) { el.classList.add('hidden'); }

function animate() {
  requestAnimationFrame(animate);

  const speed = 0.095;
  const forward = Number(state.keys['KeyW'] || state.keys['ArrowUp']) - Number(state.keys['KeyS'] || state.keys['ArrowDown']);
  const strafe = Number(state.keys['KeyD'] || state.keys['ArrowRight']) - Number(state.keys['KeyA'] || state.keys['ArrowLeft']);
  if (state.controlsEnabled) {
    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);
    direction.y = 0;
    direction.normalize();

    const side = new THREE.Vector3(-direction.z, 0, direction.x);
    camera.position.addScaledVector(direction, forward * speed);
    camera.position.addScaledVector(side, strafe * speed);
    clampPlayerPosition();
  }

  renderer.render(scene, camera);
}

function setupEvents() {
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.addEventListener('keydown', (e) => { state.keys[e.code] = true; });
  document.addEventListener('keyup', (e) => { state.keys[e.code] = false; });

  renderer.domElement.addEventListener('click', (event) => {
    if (landing.classList.contains('active')) return;
    if (!document.pointerLockElement) renderer.domElement.requestPointerLock();

    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const hit = raycaster.intersectObjects(state.objects)[0];
    if (hit?.object?.userData?.product) {
      state.selected = hit.object.userData.product;
      setProductModal(state.selected);
      openModal(productModal);
    }
  });

  document.addEventListener('mousemove', (e) => {
    if (document.pointerLockElement !== renderer.domElement || !state.controlsEnabled) return;
    state.yaw -= e.movementX * 0.0022;
    state.pitch -= e.movementY * 0.0016;
    state.pitch = THREE.MathUtils.clamp(state.pitch, -0.65, 0.65);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = state.yaw;
    camera.rotation.x = state.pitch;
  });

  cartItemsEl.addEventListener('click', handleCartAction);

  addToCartBtn.addEventListener('click', () => {
    if (state.selected) addToCart(state.selected);
    closeModal(productModal);
  });

  closeProductModalBtn.addEventListener('click', () => closeModal(productModal));
  checkoutBtn.addEventListener('click', () => openModal(checkoutModal));
  openCheckoutTopBtn.addEventListener('click', () => openModal(checkoutModal));
  closeCheckoutModalBtn.addEventListener('click', () => closeModal(checkoutModal));

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (Object.keys(state.cart).length === 0) {
      checkoutMsg.textContent = 'Add products before placing an order.';
      return;
    }
    checkoutMsg.textContent = 'Success! Your immersive supermarket order has been placed.';
    state.cart = {};
    renderCart();
    checkoutForm.reset();
  });

  enterBtn.addEventListener('click', () => {
    landing.classList.remove('active');
    state.controlsEnabled = true;
    renderer.domElement.requestPointerLock();
  });
}

buildStore();
addProducts();
setupEvents();
renderCart();
animate();
