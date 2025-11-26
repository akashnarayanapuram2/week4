// Run only the code needed for the current page
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'todo') {
    initTodoApp();
  } else if (page === 'products') {
    initProductsPage();
  } else if (page === 'portfolio') {
    initContactForm();
  }
});


// ===================== CONTACT FORM (PORTFOLIO) =====================
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const msgInput = document.getElementById('contactMsg');
  const status = document.getElementById('contactStatus');
  const contactList = document.getElementById('contactList');

  let messages = loadMessages();
  renderMessages(messages, contactList);

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // stop real submit (demo)

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const msg = msgInput.value.trim();

    if (!name || !email || !msg) {
      status.textContent = 'Please fill in all fields before sending.';
      status.style.color = '#e53935';
      return;
    }

    if (!validateEmail(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.style.color = '#e53935';
      return;
    }

    const newMessage = {
      id: Date.now(),
      name,
      email,
      msg,
      date: new Date().toLocaleString()
    };

    messages.push(newMessage);
    saveMessages(messages);
    renderMessages(messages, contactList);

    status.textContent = 'Thank you! Your (demo) message has been recorded.';
    status.style.color = '#2e7d32';
    form.reset();
  });
}

function validateEmail(email) {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
}

function loadMessages() {
  const data = localStorage.getItem('week4ContactMessages');
  return data ? JSON.parse(data) : [];
}

function saveMessages(messages) {
  localStorage.setItem('week4ContactMessages', JSON.stringify(messages));
}

function renderMessages(messages, container) {
  container.innerHTML = '';

  if (messages.length === 0) {
    const p = document.createElement('p');
    p.className = 'small-note';
    p.textContent = 'No messages submitted yet. Try sending one above!';
    container.appendChild(p);
    return;
  }

  const heading = document.createElement('h3');
  heading.textContent = 'Submitted Messages (Demo)';
  container.appendChild(heading);

  messages.slice().reverse().forEach(msg => {
    const box = document.createElement('div');
    box.className = 'contact-message';

    const title = document.createElement('p');
    title.innerHTML = `<strong>${msg.name}</strong> (${msg.email})`;

    const body = document.createElement('p');
    body.textContent = msg.msg;

    const date = document.createElement('p');
    date.className = 'contact-date';
    date.textContent = msg.date;

    box.appendChild(title);
    box.appendChild(body);
    box.appendChild(date);

    container.appendChild(box);
  });
}


// ===================== TO-DO APP (LOCAL STORAGE) =====================
let tasks = [];              // global tasks array
let todoInputElem;           // global refs for elements
let todoListElem;
let clearCompletedBtnElem;

function initTodoApp() {
  todoInputElem = document.getElementById('todoInput');
  todoListElem = document.getElementById('todoList');
  clearCompletedBtnElem = document.getElementById('clearCompletedBtn');
  const addTodoBtn = document.getElementById('addTodoBtn');

  // load tasks from localStorage
  tasks = loadTasks();
  renderTasks();

  addTodoBtn.addEventListener('click', () => {
    addTask();
  });

  todoInputElem.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  });

  clearCompletedBtnElem.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
  });
}

function loadTasks() {
  const data = localStorage.getItem('week4Tasks');
  return data ? JSON.parse(data) : [];
}

function saveTasks() {
  localStorage.setItem('week4Tasks', JSON.stringify(tasks));
}

function addTask() {
  const text = todoInputElem.value.trim();
  if (text === '') {
    alert('Please enter a task or note.');
    return;
  }

  const newTask = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  todoInputElem.value = '';
}

function renderTasks() {
  todoListElem.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'todo-item';

    const leftDiv = document.createElement('div');
    leftDiv.className = 'todo-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;

    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = task.text;
    if (task.completed) {
      span.classList.add('completed');
    }

    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks(); // re-render to update styles
    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    todoListElem.appendChild(li);
  });
}


// ===================== PRODUCTS FILTER & SORT =====================
function initProductsPage() {
  const products = [
    // Laptops
    {
      id: 1,
      name: 'Lenovo IdeaPad Slim 3',
      category: 'laptop',
      price: 45000,
      rating: 4.3,
      img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 2,
      name: 'HP Pavilion 15',
      category: 'laptop',
      price: 62000,
      rating: 4.6,
      img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 3,
      name: 'Dell Inspiron 14',
      category: 'laptop',
      price: 58000,
      rating: 4.4,
      img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 4,
      name: 'ASUS ROG Gaming Laptop',
      category: 'laptop',
      price: 95000,
      rating: 4.8,
      img: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600'
    },

    // Phones
    {
      id: 5,
      name: 'Samsung Galaxy S23',
      category: 'phone',
      price: 78000,
      rating: 4.7,
      img: 'https://images.pexels.com/photos/6078121/pexels-photo-6078121.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 6,
      name: 'Apple iPhone 14',
      category: 'phone',
      price: 90000,
      rating: 4.9,
      img: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 7,
      name: 'OnePlus 12',
      category: 'phone',
      price: 55000,
      rating: 4.5,
      img: 'https://images.pexels.com/photos/6078121/pexels-photo-6078121.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 8,
      name: 'Redmi Note 13 Pro',
      category: 'phone',
      price: 28000,
      rating: 4.2,
      img: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=600'
    },

    // Accessories
    {
      id: 9,
      name: 'Wireless Mouse',
      category: 'accessory',
      price: 1200,
      rating: 4.0,
      img: 'https://images.pexels.com/photos/5077043/pexels-photo-5077043.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 10,
      name: 'Mechanical Keyboard',
      category: 'accessory',
      price: 3500,
      rating: 4.5,
      img: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 11,
      name: 'Bluetooth Earbuds',
      category: 'accessory',
      price: 2500,
      rating: 4.2,
      img: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 12,
      name: 'USB-C Hub 6-in-1',
      category: 'accessory',
      price: 2000,
      rating: 4.1,
      img: 'https://images.pexels.com/photos/5077043/pexels-photo-5077043.jpeg?auto=compress&cs=tinysrgb&w=600'
    },

    // Tablets
    {
      id: 13,
      name: 'Apple iPad Air',
      category: 'tablet',
      price: 65000,
      rating: 4.7,
      img: 'https://images.pexels.com/photos/196646/pexels-photo-196646.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 14,
      name: 'Samsung Galaxy Tab S9',
      category: 'tablet',
      price: 52000,
      rating: 4.5,
      img: 'https://images.pexels.com/photos/5081380/pexels-photo-5081380.jpeg?auto=compress&cs=tinysrgb&w=600'
    },

    // Monitors
    {
      id: 15,
      name: 'LG 27" IPS Monitor',
      category: 'monitor',
      price: 23000,
      rating: 4.4,
      img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 16,
      name: 'Acer 24" Gaming Monitor',
      category: 'monitor',
      price: 19000,
      rating: 4.3,
      img: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600'
    },

    // Watches
    {
      id: 17,
      name: 'Apple Watch Series 9',
      category: 'watch',
      price: 45000,
      rating: 4.8,
      img: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      id: 18,
      name: 'Noise Smartwatch',
      category: 'watch',
      price: 4000,
      rating: 4.1,
      img: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const sortBySelect = document.getElementById('sortBy');
  const productGrid = document.getElementById('productGrid');

  function applyFiltersAndRender() {
    const categoryValue = categoryFilter.value;
    const priceValue = Number(priceFilter.value);
    const sortValue = sortBySelect.value;

    let filtered = [...products];

    // Category filter
    if (categoryValue !== 'all') {
      filtered = filtered.filter(p => p.category === categoryValue);
    }

    // Price filter
    if (priceValue > 0) {
      filtered = filtered.filter(p => p.price <= priceValue);
    }

    // Sorting
    if (sortValue === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rating-desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(filtered, productGrid);
  }

  categoryFilter.addEventListener('change', applyFiltersAndRender);
  priceFilter.addEventListener('change', applyFiltersAndRender);
  sortBySelect.addEventListener('change', applyFiltersAndRender);

  // Initial render
  renderProducts(products, productGrid);
}

function renderProducts(products, container) {
  container.innerHTML = '';

  if (products.length === 0) {
    const msg = document.createElement('p');
    msg.textContent = 'No products found for the selected filters.';
    container.appendChild(msg);
    return;
  }

  products.forEach(product => {
    const div = document.createElement('div');
    div.className = 'product-card';

    const img = document.createElement('img');
    img.src = product.img;
    img.alt = product.name;

    const title = document.createElement('h3');
    title.textContent = product.name;

    const details = document.createElement('p');
    details.textContent = `Category: ${capitalize(product.category)}`;

    const meta = document.createElement('p');
    meta.className = 'product-meta';
    meta.textContent = `Price: ₹${product.price} • Rating: ⭐ ${product.rating}`;

    div.appendChild(img);
    div.appendChild(title);
    div.appendChild(details);
    div.appendChild(meta);
    container.appendChild(div);
  });
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
