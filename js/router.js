import { routes, renderFoodRows } from './routes.js';
import { renderLayout } from './layout/pageLayout.js';
import {
  getAllFoods,
  saveNewFood,
  addToMealLog,
  removeFromMealLog,
  clearMealLog
} from './storage/storage.js';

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

  // Хайлт ба ангиллын шүүлтүүр + Шууд өдрийн цэсэнд нэмэх
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const tableBody = document.getElementById('foodsTableBody');

  if (searchInput && categoryFilter && tableBody) {
    const filterFoods = () => {
      const keyword = searchInput.value.toLowerCase().trim();
      const selectedCat = categoryFilter.value;
      const filtered = getAllFoods().filter(food => {
        const matchesName = food.name.toLowerCase().includes(keyword);
        const matchesCat = selectedCat === 'Бүгд' || food.category === selectedCat;
        return matchesName && matchesCat;
      });
      tableBody.innerHTML = renderFoodRows(filtered);
      document.getElementById('foodCount').textContent = `Олдсон: ${filtered.length} бүтээгдэхүүн`;
    };

    searchInput.addEventListener('input', filterFoods);
    categoryFilter.addEventListener('change', filterFoods);

    tableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.quick-add-meal');
      if (!btn) return;
      const food = getAllFoods().find(f => f.id === Number(btn.dataset.id));
      if (food) {
        addToMealLog(food, 100);
        btn.textContent = '✓ Нэмэгдлээ';
        btn.classList.replace('is-warning', 'is-success');
        setTimeout(() => {
          btn.textContent = '+ Цэс';
          btn.classList.replace('is-success', 'is-warning');
        }, 1000);
      }
    });
  }

  // 2.12: Шинэ хүнс бүртгэх форм
  const addFoodForm = document.getElementById('addFoodForm');
  if (addFoodForm) {
    addFoodForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('newFoodName').value.trim();
      const category = document.getElementById('newFoodCategory').value;
      const calories = Number(document.getElementById('newFoodCalories').value);
      const protein = Number(document.getElementById('newFoodProtein').value);
      const fat = Number(document.getElementById('newFoodFat').value);
      const carbs = Number(document.getElementById('newFoodCarbs').value);
      const description = document.getElementById('newFoodDesc').value.trim();

      if (name.length < 2) {
        document.getElementById('formMessage').innerHTML =
          `<div class="notification is-danger is-light">Хүнсний нэр хамгийн багадаа 2 тэмдэгттэй байна!</div>`;
        return;
      }

      saveNewFood({ name, category, calories, protein, fat, carbs, description });
      window.location.hash = '#/foods';
    });
  }

  // 2.11: Дэлгэрэнгүй хуудаснаас граммаар өдрийн цэсэнд нэмэх
  const addDetailBtn = document.getElementById('addDetailToMealBtn');
  if (addDetailBtn) {
    addDetailBtn.addEventListener('click', () => {
      const food = getAllFoods().find(f => f.id === Number(addDetailBtn.dataset.id));
      const grams = Number(document.getElementById('detailGramsInput').value) || 100;
      if (food) {
        addToMealLog(food, grams);
        document.getElementById('detailAddedMsg').innerHTML =
          `<span class="tag is-success is-medium">✓ "${food.name}" (${grams}г) өдрийн цэсэнд амжилттай нэмэгдлээ!</span>`;
      }
    });
  }

  // 2.11 & 2.13: Өдрийн цэснээс устгах болон цэвэрлэх
  document.querySelectorAll('.remove-meal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromMealLog(btn.dataset.id);
      router();
    });
  });

  const clearMealBtn = document.getElementById('clearMealBtn');
  if (clearMealBtn) {
    clearMealBtn.addEventListener('click', () => {
      clearMealLog();
      router();
    });
  }

  // Тооцоолуур
  const calcBtn = document.getElementById('calcBtn');
  if (calcBtn) {
    const calculateNutrition = () => {
      const foodId = Number(document.getElementById('calcFoodSelect').value);
      const grams = Number(document.getElementById('calcGramInput').value) || 0;
      const food = getAllFoods().find(f => f.id === foodId);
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