export function renderNavbar() {
  return `
    <nav class="navbar is-dark" role="navigation" aria-label="main navigation">
      <div class="container">
        <div class="navbar-brand">
          <a class="navbar-item has-text-weight-bold" href="#/">
            <i class="fas fa-leaf has-text-success mr-2"></i>
            ХҮНСНИЙ САН SPA
          </a>
          <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false">
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
            <span aria-hidden="true"></span>
          </a>
        </div>
        <div class="navbar-menu">
          <div class="navbar-start">
            <a class="navbar-item" href="#/">Нүүр</a>
            <a class="navbar-item" href="#/foods">Хүнсний жагсаалт</a>
            <a class="navbar-item" href="#/meal-plan">Өдрийн цэс</a>
            <a class="navbar-item" href="#/add-food">Хүнс нэмэх</a>
            <a class="navbar-item" href="#/calculator">Тооцоолуур</a>
            <a class="navbar-item" href="#/about">Төслийн тухай</a>
          </div>
          <div class="navbar-end">
            <div class="navbar-item">
              <span class="tag is-success is-light">Оюутан: Тэмүүлэн</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `;
}