const boats = [
  {
    id: 1,
    title: 'Bayliner VR5',
    type: 'катер',
    price: '3 450 000 ₽',
    image: 'фото/photo_1_2026-05-05_17-51-19.jpg',
    images: [
      'фото/photo_1_2026-05-05_17-51-19.jpg',
      'фото/photo_2_2026-05-05_17-51-19.jpg',
    ],
    desc: 'Мощный катер длиной 7.2 м с просторным кокпитом. Идеален для прогулок по воде и рыбалки. Оснащён двигателем Mercury 250 л.с.',
    specs: ['Длина: 7.2 м', 'Мотор: Mercury 250 л.с.', 'Пассажиры: 8 чел.', 'Год: 2023'],
  },
  {
    id: 2,
    title: 'Quicksilver 675',
    type: 'лодка',
    price: '1 890 000 ₽',
    image: 'фото/photo_3_2026-05-05_17-51-19.jpg',
    images: [
      'фото/photo_3_2026-05-05_17-51-19.jpg',
      'фото/photo_4_2026-05-05_17-51-19.jpg',
    ],
    desc: 'Надувная лодка с жёстким корпусом. Лёгкая, манёвренная, отлично подходит для начинающих. Вмещает до 6 человек.',
    specs: ['Длина: 6.75 м', 'Мотор: Yamaha 115 л.с.', 'Пассажиры: 6 чел.', 'Год: 2024'],
  },
  {
    id: 3,
    title: 'Sea Ray SPX 210',
    type: 'катер',
    price: '4 200 000 ₽',
    image: 'фото/photo_5_2026-05-05_17-51-19.jpg',
    images: [
      'фото/photo_5_2026-05-05_17-51-19.jpg',
      'фото/image_2026-05-05_17-51-10.png',
    ],
    desc: 'Премиальный катер с комфортабельным салоном, мягкими сиденьями и аудиосистемой. Для водных прогулок и отдыха.',
    specs: ['Длина: 6.4 м', 'Мотор: MerCruiser 300 л.с.', 'Пассажиры: 8 чел.', 'Год: 2024'],
  },
  {
    id: 4,
    title: 'Jeanneau 895',
    type: 'яхта',
    price: '8 900 000 ₽',
    image: 'фото/image_2026-05-05_17-25-34.png',
    images: [
      'фото/image_2026-05-05_17-25-34.png',
      'фото/image_2026-05-05_17-25-34 (2).png',
    ],
    desc: 'Парусная яхта с каютами и камбузом. Подходит для длительных путешествий. Корпус из стеклопластика.',
    specs: ['Длина: 8.95 м', 'Паруса: 38 м²', 'Каюты: 2', 'Год: 2022'],
  },
  {
    id: 5,
    title: 'Yamarin 6200',
    type: 'лодка',
    price: '2 150 000 ₽',
    image: 'фото/image_2026-05-05_17-51-10 (2).png',
    images: [
      'фото/image_2026-05-05_17-51-10 (2).png',
      'фото/image_2026-05-05_17-51-10.png',
    ],
    desc: 'Финская моторная лодка для рыбалки и семейного отдыха. Экономичный двигатель и удобная компоновка.',
    specs: ['Длина: 6.2 м', 'Мотор: Suzuki 150 л.с.', 'Пассажиры: 7 чел.', 'Год: 2023'],
  },
  {
    id: 6,
    title: 'Bavaria 37 Cruiser',
    type: 'яхта',
    price: '12 500 000 ₽',
    image: 'фото/image_2026-05-05_17-51-10.png',
    images: [
      'фото/image_2026-05-05_17-51-10.png',
      'фото/photo_3_2026-05-05_17-51-19.jpg',
    ],
    desc: 'Комфортабельная круизная яхта с полноценным салоном, гальюном и кухней. Отличный выбор для дальних переходов.',
    specs: ['Длина: 11.3 м', 'Мотор: Volvo Penta 220 л.с.', 'Пассажиры: 10 чел.', 'Год: 2021'],
  },
  {
    id: 7,
    title: 'Ribcraft 4.8',
    type: 'лодка',
    price: '1 250 000 ₽',
    image: 'фото/image_2026-05-05_17-25-34 (2).png',
    images: [
      'фото/image_2026-05-05_17-25-34 (2).png',
      'фото/photo_4_2026-05-05_17-51-19.jpg',
    ],
    desc: 'Компактная RIB-лодка для рыбалки и активного отдыха. Легко транспортируется на прицепе.',
    specs: ['Длина: 4.8 м', 'Мотор: Tohatsu 60 л.с.', 'Пассажиры: 5 чел.', 'Год: 2024'],
  },
  {
    id: 8,
    title: 'Formula 240 Bowrider',
    type: 'катер',
    price: '5 800 000 ₽',
    image: 'фото/photo_2_2026-05-05_17-51-19.jpg',
    images: [
      'фото/photo_2_2026-05-05_17-51-19.jpg',
      'фото/photo_5_2026-05-05_17-51-19.jpg',
    ],
    desc: 'Роскошный катер с отделкой из натурального дерева и премиальной аудиосистемой. Максимальный комфорт на воде.',
    specs: ['Длина: 7.3 м', 'Мотор: Volvo Penta 320 л.с.', 'Пассажиры: 10 чел.', 'Год: 2024'],
  },
];

function renderCatalog(filter = 'all') {
  const grid = document.getElementById('catalogGrid');
  const filtered = filter === 'all' ? boats : boats.filter(b => b.type === filter);

  grid.innerHTML = filtered.map(b => `
    <div class="product-card" data-id="${b.id}">
      <img class="product-card__image" src="${b.image}" alt="${b.title}" loading="lazy" />
      <div class="product-card__body">
        <h3 class="product-card__title">${b.title}</h3>
        <p>${b.desc.slice(0, 80)}...</p>
        <div class="product-card__meta">
          <span class="product-card__price">${b.price}</span>
          <span class="product-card__type">${b.type}</span>
        </div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => openModal(Number(card.dataset.id)));
  });
}

function openModal(id) {
  const boat = boats.find(b => b.id === id);
  if (!boat) return;

  const modal = document.getElementById('productModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <img src="${boat.images[0]}" alt="${boat.title}" />
    <div class="modal__info">
      <h2>${boat.title}</h2>
      <div class="price">${boat.price}</div>
      <p class="desc">${boat.desc}</p>
      <ul class="specs">
        ${boat.specs.map(s => `<li>${s}</li>`).join('')}
      </ul>
      <br/>
      <button class="btn btn--primary" onclick="alert('Спасибо! Мы свяжемся с вами в ближайшее время.')">
        Запросить цену
      </button>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow = '';
}

// Burger menu
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('nav').classList.toggle('open');
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCatalog(btn.dataset.filter);
  });
});

// Modal close
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('productModal').addEventListener('click', e => {
  if (e.target.classList.contains('modal__backdrop')) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('Спасибо! Мы свяжемся с вами в ближайшее время.');
  e.target.reset();
});

// Nav close on link click
document.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('nav').classList.remove('open');
  });
});

// Init
renderCatalog();
