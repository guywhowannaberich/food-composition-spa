import { routes, renderFoodRows } from './routes.js';
import { renderLayout } from './layout/pageLayout.js';
import { foodsData } from './data/foods.js';

export function router() {
  const fullHash = window.location.hash || '#/';
  const [path, queryString] = fullHash.split('?');
  const params = new URLSearchParams(queryString || '');

  const route = routes[path] || routes['404'];
  const appContainer = document.getElementById('app');

  document.title = `${route.title} | Хүнсний найрлагын сан`;
  appContainer.innerHTML = renderLayout(route.view(params));

  // Идэвхтэй цэс тодруулах
  document.querySelectorAll('.navbar-menu .navbar-item').forEach(item => {
    item.classList.toggle('is-active', item.getAttribute('href') === path);
  });

  // Burger цэс
  const burger = document.querySelector('.navbar-burger');
  const menu = document.querySelector('.navbar-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('is-active');
      menu.classList.toggle('is-active');
    });
  }

  // 2.7 - 2.8: Хайлт ба ангиллын шүүлтүүр идэвхжүүлэх
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  if (searchInput && categoryFilter) {
    const filterFoods = () => {
      const keyword = searchInput.value.toLowerCase().trim();
      const selectedCat = categoryFilter.value;

      const filtered = foodsData.filter(food => {
        const matchesName = food.name.toLowerCase().includes(keyword);
        const matchesCat = selectedCat === 'Бүгд' || food.category === selectedCat;
        return matchesName && matchesCat;
      });

      document.getElementById('foodsTableBody').innerHTML = renderFoodRows(filtered);
      document.getElementById('foodCount').textContent = `Олдсон: ${filtered.length} бүтээгдэхүүн`;
    };

    searchInput.addEventListener('input', filterFoods);
    categoryFilter.addEventListener('change', filterFoods);
  }

  // 2.9: Шим тэжээл тооцоолох эвент
  const calcBtn = document.getElementById('calcBtn');
  if (calcBtn) {
    const calculateNutrition = () => {
      const foodId = Number(document.getElementById('calcFoodSelect').value);
      const grams = Number(document.getElementById('calcGramInput').value) || 0;
      const food = foodsData.find(f => f.id === foodId);
      if (!food) return;

      const factor = grams / 100;
      document.getElementById('calcResult').innerHTML = `
        <div class="notification is-success is-light">
          <h4 class="title is-5">${food.name} — ${grams}г дахь шим тэжээл:</h4>
          <p>
            <strong>Илчлэг:</strong> ${(food.calories * factor).toFixed(1)} ккал |
            <strong>Уураг:</strong> ${(food.protein * factor).toFixed(1)} г |
            <strong>Өөх тос:</strong> ${(food.fat * factor).toFixed(1)} г |
            <strong>Нүүрс ус:</strong> ${(food.carbs * factor).toFixed(1)} г
          </p>
        </div>
      `;
    };
    calcBtn.addEventListener('click', calculateNutrition);
    calculateNutrition();
  }
}

export function initRouter() {
  window.addEventListener('hashchange', router);
  router();
}