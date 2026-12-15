import { getAllFoods, getMealLog } from './storage/storage.js';

export const routes = {
  '#/': {
    title: 'Нүүр хуудас',
    view: () => {
      const totalFoods = getAllFoods().length;
      const mealCount = getMealLog().length;
      return `
        <section class="hero is-success is-bold">
          <div class="hero-body">
            <div class="container">
              <h1 class="title">Монгол хүнсний найрлагын мэдээллийн сан</h1>
              <h2 class="subtitle">Single Page Application (SPA) — Лабораторийн ажил №3 (2.10–2.13)</h2>
              <div class="buttons mt-4">
                <a href="#/foods" class="button is-light is-medium">
                  <span class="icon"><i class="fas fa-utensils"></i></span>
                  <span>Хүнсний сан (${totalFoods})</span>
                </a>
                <a href="#/meal-plan" class="button is-warning is-medium">
                  <span class="icon"><i class="fas fa-clipboard-list"></i></span>
                  <span>Өдрийн цэс (${mealCount})</span>
                </a>
                <a href="#/add-food" class="button is-dark is-medium">
                  <span class="icon"><i class="fas fa-plus-circle"></i></span>
                  <span>Шинэ хүнс нэмэх</span>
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
                  <h3 class="title is-5"><i class="fas fa-hdd has-text-success"></i> LocalStorage хадгалалт (2.10)</h3>
                  <p>Хэрэглэгчийн оруулсан өгөгдөл хөтчийн санах ойд хадгалагдаж, хуудас сэргээхэд устахгүй.</p>
                </div>
              </div>
              <div class="column">
                <div class="box">
                  <h3 class="title is-5"><i class="fas fa-chart-pie has-text-info"></i> Өдрийн хоолны цэс (2.11 & 2.13)</h3>
                  <p>Өдрийн турш хэрэглэсэн хүнсээ бүртгэж нийт илчлэг, уураг, өөх тос, нүүрс усыг нэгтгэн хянана.</p>
                </div>
              </div>
              <div class="column">
                <div class="box">
                  <h3 class="title is-5"><i class="fas fa-edit has-text-warning"></i> Шинэ хүнс бүртгэх (2.12)</h3>
                  <p>Өгөгдлийн санд байхгүй шинэ хүнсний бүтээгдэхүүнийг баталгаажуулалттай (Validation) нэмнэ.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }
  },

  '#/foods': {
    title: 'Хүнсний жагсаалт',
    view: () => {
      const foods = getAllFoods();
      const categories = ['Бүгд', ...new Set(foods.map(item => item.category))];
      return `
        <section class="section">
          <div class="container">
            <div class="is-flex is-justify-content-space-between is-align-items-center mb-4">
              <h1 class="title is-3 mb-0">Хүнсний бүтээгдэхүүний шим тэжээл (100г)</h1>
              <a href="#/add-food" class="button is-success">
                <span class="icon"><i class="fas fa-plus"></i></span>
                <span>Шинэ хүнс нэмэх</span>
              </a>
            </div>
            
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

            <div id="foodCount" class="mb-3 has-text-grey is-size-6">Нийт: ${foods.length} бүтээгдэхүүн</div>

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
                ${renderFoodRows(foods)}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }
  },

  '#/meal-plan': {
    title: 'Өдрийн хоолны цэс',
    view: () => {
      const log = getMealLog();
      const totals = log.reduce(
        (acc, item) => ({
          calories: acc.calories + item.calories,
          protein: acc.protein + item.protein,
          fat: acc.fat + item.fat,
          carbs: acc.carbs + item.carbs
        }),
        { calories: 0, protein: 0, fat: 0, carbs: 0 }
      );

      return `
        <section class="section">
          <div class="container">
            <div class="is-flex is-justify-content-space-between is-align-items-center mb-4">
              <h1 class="title is-3 mb-0">Миний өдрийн хоолны төлөвлөгөө (2.11 & 2.13)</h1>
              ${log.length > 0 ? `<button id="clearMealBtn" class="button is-danger is-outlined">Бүгдийг цэвэрлэх</button>` : ''}
            </div>

            <!-- 2.13: Нэгдсэн шим тэжээлийн хянах самбар -->
            <div class="columns has-text-centered mb-5">
              <div class="column"><div class="notification is-warning is-light"><strong class="is-size-4">${totals.calories.toFixed(1)} ккал</strong><br>Нийт илчлэг</div></div>
              <div class="column"><div class="notification is-danger is-light"><strong class="is-size-4">${totals.protein.toFixed(1)} г</strong><br>Нийт уураг</div></div>
              <div class="column"><div class="notification is-info is-light"><strong class="is-size-4">${totals.fat.toFixed(1)} г</strong><br>Нийт өөх тос</div></div>
              <div class="column"><div class="notification is-success is-light"><strong class="is-size-4">${totals.carbs.toFixed(1)} г</strong><br>Нийт нүүрс ус</div></div>
            </div>

            ${
              log.length === 0
                ? `<div class="box has-text-centered py-6">
                    <p class="subtitle has-text-grey">Өдрийн цэсэнд хүнс бүртгэгдээгүй байна.</p>
                    <a href="#/foods" class="button is-success">Хүнсний жагсаалтаас нэмэх</a>
                   </div>`
                : `<table class="table is-fullwidth is-striped is-bordered">
                    <thead>
                      <tr class="has-background-warning-light">
                        <th>№</th>
                        <th>Хүнсний нэр</th>
                        <th>Хэмжээ (г)</th>
                        <th>Илчлэг (ккал)</th>
                        <th>Уураг (г)</th>
                        <th>Өөх тос (г)</th>
                        <th>Нүүрс ус (г)</th>
                        <th>Устгах</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${log
                        .map(
                          (item, idx) => `
                        <tr>
                          <td>${idx + 1}</td>
                          <td><strong>${item.name}</strong></td>
                          <td>${item.grams} г</td>
                          <td>${item.calories}</td>
                          <td>${item.protein}</td>
                          <td>${item.fat}</td>
                          <td>${item.carbs}</td>
                          <td>
                            <button class="button is-small is-danger is-light remove-meal-btn" data-id="${item.entryId}">
                              <i class="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      `
                        )
                        .join('')}
                    </tbody>
                  </table>`
            }
          </div>
        </section>
      `;
    }
  },

  '#/add-food': {
    title: 'Шинэ хүнс нэмэх',
    view: () => `
      <section class="section">
        <div class="container" style="max-width: 720px;">
          <h1 class="title is-3">Мэдээллийн санд шинэ хүнс бүртгэх (2.12)</h1>
          <form id="addFoodForm" class="box">
            <div class="field">
              <label class="label">Хүнсний бүтээгдэхүүний нэр *</label>
              <div class="control">
                <input id="newFoodName" class="input" type="text" placeholder="Жишээ нь: Адууны мах (чанасан)" required>
              </div>
            </div>

            <div class="field">
              <label class="label">Ангилал *</label>
              <div class="control">
                <div class="select is-fullwidth">
                  <select id="newFoodCategory">
                    <option value="Мах, махан бүтээгдэхүүн">Мах, махан бүтээгдэхүүн</option>
                    <option value="Сүү, цагаан идээ">Сүү, цагаан идээ</option>
                    <option value="Үр тариа, гурил">Үр тариа, гурил</option>
                    <option value="Хүнсний ногоо">Хүнсний ногоо</option>
                    <option value="Жимс, жимсгэнэ">Жимс, жимсгэнэ</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="columns">
              <div class="column">
                <label class="label">Илчлэг (ккал) *</label>
                <input id="newFoodCalories" class="input" type="number" step="0.1" min="0" placeholder="180" required>
              </div>
              <div class="column">
                <label class="label">Уураг (г) *</label>
                <input id="newFoodProtein" class="input" type="number" step="0.1" min="0" placeholder="20.5" required>
              </div>
              <div class="column">
                <label class="label">Өөх тос (г) *</label>
                <input id="newFoodFat" class="input" type="number" step="0.1" min="0" placeholder="9.0" required>
              </div>
              <div class="column">
                <label class="label">Нүүрс ус (г) *</label>
                <input id="newFoodCarbs" class="input" type="number" step="0.1" min="0" placeholder="0.0" required>
              </div>
            </div>

            <div class="field">
              <label class="label">Тайлбар</label>
              <div class="control">
                <textarea id="newFoodDesc" class="textarea" rows="2" placeholder="Шим тэжээлийн онцлог..."></textarea>
              </div>
            </div>

            <div id="formMessage" class="mb-3"></div>

            <div class="buttons">
              <button type="submit" class="button is-success">
                <span class="icon"><i class="fas fa-save"></i></span>
                <span>Хадгалах</span>
              </button>
              <a href="#/foods" class="button is-light">Буцах</a>
            </div>
          </form>
        </div>
      </section>
    `
  },

  '#/food-detail': {
    title: 'Дэлгэрэнгүй мэдээлэл',
    view: (params) => {
      const id = Number(params?.get('id'));
      const food = getAllFoods().find(item => item.id === id);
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
              <p class="subtitle is-5 has-text-grey">${food.description || 'Шим тэжээлийн мэдээлэл.'}</p>
              <hr>
              <div class="columns has-text-centered mt-3">
                <div class="column"><div class="notification is-warning is-light"><strong>${food.calories} ккал</strong><br>Илчлэг</div></div>
                <div class="column"><div class="notification is-danger is-light"><strong>${food.protein} г</strong><br>Уураг</div></div>
                <div class="column"><div class="notification is-info is-light"><strong>${food.fat} г</strong><br>Өөх тос</div></div>
                <div class="column"><div class="notification is-success is-light"><strong>${food.carbs} г</strong><br>Нүүрс ус</div></div>
              </div>
              <div class="field has-addons mt-4">
                <div class="control">
                  <input id="detailGramsInput" class="input" type="number" value="100" min="1" max="3000">
                </div>
                <div class="control">
                  <button id="addDetailToMealBtn" data-id="${food.id}" class="button is-warning">
                    <span class="icon"><i class="fas fa-plus"></i></span>
                    <span>Өдрийн цэсэнд нэмэх (г)</span>
                  </button>
                </div>
              </div>
              <div id="detailAddedMsg" class="mt-2"></div>
            </div>
          </div>
        </section>
      `;
    }
  },

  '#/calculator': {
    title: 'Шим тэжээл тооцоолуур',
    view: () => {
      const foods = getAllFoods();
      return `
        <section class="section">
          <div class="container">
            <h1 class="title is-3">Хүнсний шим тэжээл тооцоолох</h1>
            <div class="box">
              <div class="columns">
                <div class="column is-6">
                  <label class="label">Хүнсний бүтээгдэхүүн сонгох:</label>
                  <div class="select is-fullwidth">
                    <select id="calcFoodSelect">
                      ${foods.map(f => `<option value="${f.id}">${f.name} (${f.calories} ккал / 100г)</option>`).join('')}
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
      `;
    }
  },

  '#/about': {
    title: 'Төслийн тухай',
    view: () => `
      <section class="section">
        <div class="container">
          <div class="notification is-info is-light">
            <h1 class="title is-4">Лабораторийн ажил №3 — Төслийн мэдээлэл</h1>
            <p>Энэхүү SPA аппликейшнийг <strong>Тэмүүлэн (swe2461078)</strong> миний бие "Хүнсний найрлагын мэдээллийн сангаар Single Page Application бүтээх төсөл" гарын авлагын 2.10–2.13-р бүлгийн дагуу хөгжүүлэв.</p>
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
  return list
    .map(
      (food, index) => `
    <tr>
      <td>${index + 1}</td>
      <td><strong>${food.name}</strong></td>
      <td><span class="tag is-light">${food.category}</span></td>
      <td>${food.calories}</td>
      <td>${food.protein}</td>
      <td>${food.fat}</td>
      <td>${food.carbs}</td>
      <td>
        <div class="buttons are-small">
          <a href="#/food-detail?id=${food.id}" class="button is-success is-outlined">Дэлгэрэнгүй</a>
          <button class="button is-warning is-light quick-add-meal" data-id="${food.id}" title="100г өдрийн цэсэнд нэмэх">+ Цэс</button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');
}