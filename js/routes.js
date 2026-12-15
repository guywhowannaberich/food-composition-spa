import { foodsData } from './data/foods.js';

export const routes = {
  '#/': {
    title: 'Нүүр хуудас',
    view: () => `
      <section class="hero is-success is-bold">
        <div class="hero-body">
          <div class="container">
            <h1 class="title">Монгол хүнсний найрлагын мэдээллийн сан</h1>
            <h2 class="subtitle">Single Page Application (SPA) — Лабораторийн ажил №2 (2.6–2.9)</h2>
            <div class="buttons mt-4">
              <a href="#/foods" class="button is-light is-medium">
                <span class="icon"><i class="fas fa-search"></i></span>
                <span>Хүнсний сан ба Хайлт</span>
              </a>
              <a href="#/calculator" class="button is-dark is-medium">
                <span class="icon"><i class="fas fa-calculator"></i></span>
                <span>Шим тэжээл тооцоолох</span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="columns">
            <div class="column">
              <div class="box">
                <h3 class="title is-5"><i class="fas fa-database has-text-success"></i> Динамик өгөгдөл (2.6)</h3>
                <p>Хүнсний бүтээгдэхүүний мэдээллийг тусдаа JavaScript модулиас уншиж дэлгэцэнд харуулна.</p>
              </div>
            </div>
            <div class="column">
              <div class="box">
                <h3 class="title is-5"><i class="fas fa-filter has-text-info"></i> Хайлт ба Шүүлтүүр (2.7–2.8)</h3>
                <p>Хүнсний нэрээр хайх болон ангиллаар шүүх интерактив боломжтой.</p>
              </div>
            </div>
            <div class="column">
              <div class="box">
                <h3 class="title is-5"><i class="fas fa-calculator has-text-warning"></i> Динамик маршрут ба Тооцоолуур (2.9)</h3>
                <p>Хүнс тус бүрийн дэлгэрэнгүй мэдээлэл болон граммаар шим тэжээл тооцоолно.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `
  },

  '#/foods': {
    title: 'Хүнсний жагсаалт',
    view: () => {
      const categories = ['Бүгд', ...new Set(foodsData.map(item => item.category))];
      return `
        <section class="section">
          <div class="container">
            <h1 class="title is-3">Хүнсний бүтээгдэхүүний шим тэжээл (100г тутамд)</h1>
            
            <!-- 2.7: Хайлт болон ангиллаар шүүх хэсэг -->
            <div class="box has-background-light">
              <div class="columns">
                <div class="column is-7">
                  <label class="label">Хүнсний нэрээр хайх:</label>
                  <div class="control has-icons-left">
                    <input id="searchInput" class="input" type="text" placeholder="Жишээ нь: Үхрийн мах, Сүү, Талх...">
                    <span class="icon is-left"><i class="fas fa-search"></i></span>
                  </div>
                </div>
                <div class="column is-5">
                  <label class="label">Ангиллаар шүүх:</label>
                  <div class="select is-fullwidth">
                    <select id="categoryFilter">
                      ${categories.map(cat => `<option value="${cat}">${cat}</option>`).join('')}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div id="foodCount" class="mb-3 has-text-grey is-size-6">Нийт: ${foodsData.length} бүтээгдэхүүн</div>

            <table class="table is-fullwidth is-striped is-hoverable is-bordered">
              <thead>
                <tr class="has-background-success-light">
                  <th>№</th>
                  <th>Хүнсний нэр</th>
                  <th>Ангилал</th>
                  <th>Илчлэг (ккал)</th>
                  <th>Уураг (г)</th>
                  <th>Өөх тос (г)</th>
                  <th>Нүүрс ус (г)</th>
                  <th>Үйлдэл</th>
                </tr>
              </thead>
              <tbody id="foodsTableBody">
                ${renderFoodRows(foodsData)}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }
  },

  '#/food-detail': {
    title: 'Дэлгэрэнгүй мэдээлэл',
    view: (params) => {
      const id = Number(params?.get('id'));
      const food = foodsData.find(item => item.id === id);
      if (!food) {
        return `
          <section class="section has-text-centered">
            <h2 class="title is-4 has-text-danger">Хүнсний мэдээлэл олдсонгүй</h2>
            <a href="#/foods" class="button is-success">Жагсаалт руу буцах</a>
          </section>
        `;
      }
      return `
        <section class="section">
          <div class="container">
            <a href="#/foods" class="button is-light mb-4">
              <span class="icon"><i class="fas fa-arrow-left"></i></span>
              <span>Буцах</span>
            </a>
            <div class="box">
              <span class="tag is-success is-medium mb-2">${food.category}</span>
              <h1 class="title is-2">${food.name}</h1>
              <p class="subtitle is-5 has-text-grey">${food.description}</p>
              <hr>
              <h3 class="title is-5">100 грамм дахь шим тэжээлийн үзүүлэлт:</h3>
              <div class="columns has-text-centered mt-3">
                <div class="column"><div class="notification is-warning is-light"><strong>${food.calories} ккал</strong><br>Илчлэг</div></div>
                <div class="column"><div class="notification is-danger is-light"><strong>${food.protein} г</strong><br>Уураг</div></div>
                <div class="column"><div class="notification is-info is-light"><strong>${food.fat} г</strong><br>Өөх тос</div></div>
                <div class="column"><div class="notification is-success is-light"><strong>${food.carbs} г</strong><br>Нүүрс ус</div></div>
              </div>
            </div>
          </div>
        </section>
      `;
    }
  },

  '#/calculator': {
    title: 'Шим тэжээл тооцоолуур',
    view: () => `
      <section class="section">
        <div class="container">
          <h1 class="title is-3">Хүнсний шим тэжээл тооцоолох (2.9)</h1>
          <div class="box">
            <div class="columns">
              <div class="column is-6">
                <label class="label">Хүнсний бүтээгдэхүүн сонгох:</label>
                <div class="select is-fullwidth">
                  <select id="calcFoodSelect">
                    ${foodsData.map(f => `<option value="${f.id}">${f.name} (${f.calories} ккал / 100г)</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="column is-4">
                <label class="label">Хэмжээ (граммаар):</label>
                <input id="calcGramInput" class="input" type="number" value="150" min="1" max="5000">
              </div>
              <div class="column is-2 is-flex is-align-items-flex-end">
                <button id="calcBtn" class="button is-success is-fullwidth">Тооцоолох</button>
              </div>
            </div>
            <div id="calcResult" class="mt-4"></div>
          </div>
        </div>
      </section>
    `
  },

  '#/about': {
    title: 'Төслийн тухай',
    view: () => `
      <section class="section">
        <div class="container">
          <div class="notification is-info is-light">
            <h1 class="title is-4">Лабораторийн ажил №2 — Төслийн мэдээлэл</h1>
            <p>Энэхүү SPA аппликейшнийг <strong>Тэмүүлэн (swe2461078)</strong> миний бие "Хүнсний найрлагын мэдээллийн сангаар Single Page Application бүтээх төсөл" гарын авлагын 2.6–2.9-р бүлгийн дагуу хөгжүүлэв.</p>
          </div>
        </div>
      </section>
    `
  },

  '404': {
    title: 'Хуудас олдсонгүй',
    view: () => `
      <section class="section has-text-centered">
        <h1 class="title is-1 has-text-danger">404</h1>
        <p class="subtitle">Уучлаарай, таны хайсан хуудас олдсонгүй.</p>
        <a href="#/" class="button is-success">Нүүр хуудас руу буцах</a>
      </section>
    `
  }
};

export function renderFoodRows(list) {
  if (list.length === 0) {
    return `<tr><td colspan="8" class="has-text-centered has-text-grey">Тохирох хүнс олдсонгүй.</td></tr>`;
  }
  return list.map((food, index) => `
    <tr>
      <td>${index + 1}</td>
      <td><strong>${food.name}</strong></td>
      <td><span class="tag is-light">${food.category}</span></td>
      <td>${food.calories}</td>
      <td>${food.protein}</td>
      <td>${food.fat}</td>
      <td>${food.carbs}</td>
      <td>
        <a href="#/food-detail?id=${food.id}" class="button is-small is-success is-outlined">
          Дэлгэрэнгүй
        </a>
      </td>
    </tr>
  `).join('');
}