export const routes = {
  '#/': {
    title: 'Нүүр хуудас',
    view: () => `
      <section class="hero is-success is-bold">
        <div class="hero-body">
          <div class="container">
            <h1 class="title">Монгол хүнсний найрлагын мэдээллийн сан</h1>
            <h2 class="subtitle">Single Page Application (SPA) — Лабораторийн ажил №1</h2>
            <a href="#/foods" class="button is-light is-medium mt-3">
              <span class="icon"><i class="fas fa-utensils"></i></span>
              <span>Хүнсний жагсаалт үзэх</span>
            </a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="columns">
            <div class="column">
              <div class="box">
                <h3 class="title is-5"><i class="fas fa-bolt has-text-success"></i> Хурдан ажиллагаа</h3>
                <p>Хуудас дахин ачаалахгүйгээр Hash Router ашиглан шилжинэ.</p>
              </div>
            </div>
            <div class="column">
              <div class="box">
                <h3 class="title is-5"><i class="fas fa-cubes has-text-info"></i> Модульчлагдсан бүтэц</h3>
                <p>Navbar, Footer, Layout зэрэг бүрэлдэхүүн хэсгүүд тусдаа файлд зохион байгуулагдсан.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `
  },
  '#/foods': {
    title: 'Хүнсний жагсаалт',
    view: () => `
      <section class="section">
        <div class="container">
          <h1 class="title is-3">Түгээмэл хүнсний бүтээгдэхүүний шим тэжээл (100г тутамд)</h1>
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
              </tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>Үхрийн мах (гол мах)</td><td>Мах, махан бүтээгдэхүүн</td><td>187</td><td>21.5</td><td>11.2</td><td>0.0</td></tr>
              <tr><td>2</td><td>Үнээний сүү (3.2%)</td><td>Сүү, цагаан идээ</td><td>60</td><td>3.2</td><td>3.2</td><td>4.7</td></tr>
              <tr><td>3</td><td>Аарц (тослог)</td><td>Сүү, цагаан идээ</td><td>156</td><td>14.0</td><td>9.0</td><td>3.5</td></tr>
              <tr><td>4</td><td>Бүхэл үрийн талх</td><td>Үр тариа, гурил</td><td>247</td><td>13.0</td><td>3.4</td><td>41.0</td></tr>
            </tbody>
          </table>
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
            <h1 class="title is-4">Төслийн мэдээлэл</h1>
            <p>Энэхүү аппликейшнийг <strong>[Өөрийн нэр]</strong> миний бие "Хүнсний найрлагын мэдээллийн сангаар Single Page Application бүтээх төсөл" гарын авлагын 2.1–2.5-р бүлгийн дагуу хөгжүүлэв.</p>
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