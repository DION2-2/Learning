import Image from 'next/image';

const featuredDishes = [
  {
    name: '石锅拌饭',
    korean: 'Bibimbap',
    price: '¥48',
    image:
      'https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=900&q=80',
    detail: '热石锅、五色蔬菜、溏心蛋，拌入手作辣酱。',
  },
  {
    name: '韩式烤五花',
    korean: 'Samgyeopsal',
    price: '¥88',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Korean%20barbecue-Samgyeopsal-01.jpg?width=900',
    detail: '厚切五花配生菜、蒜片、青阳辣椒和包饭酱。',
  },
  {
    name: '泡菜豆腐锅',
    korean: 'Kimchi Jjigae',
    price: '¥42',
    image:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80',
    detail: '老泡菜慢炖，汤底酸辣浓郁，适合配米饭。',
  },
];

const smallPlates = ['海鲜葱饼', '辣炒年糕', '韩式炸鸡', '酱蟹饭团'];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#top" aria-label="首尔小馆首页">
          <span className="brand-mark">首</span>
          <span>首尔小馆</span>
        </a>
        <div className="nav-links" aria-label="页面导航">
          <a href="#menu">菜单</a>
          <a href="#story">氛围</a>
          <a href="#booking">预订</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="hero-media" aria-hidden="true" />

        <div className="hero-content">
          <p className="eyebrow">Korean Table · 炭火 · 小菜无限续</p>
          <h1>首尔小馆</h1>
          <p className="hero-copy">
            一间热气腾腾的韩食餐馆：烤肉在桌边滋滋作响，泡菜锅冒着热汤，
            每一桌都配齐当日小菜。
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#booking">
              预约晚餐
            </a>
            <a className="secondary-btn" href="#menu">
              查看菜单
            </a>
          </div>
        </div>

        <aside className="open-card" aria-label="营业信息">
          <span>今日营业</span>
          <strong>11:30 - 22:30</strong>
          <p>东城区望京街 18 号 · 近地铁 C 口</p>
        </aside>
      </section>

      <section className="quick-info" aria-label="餐厅亮点">
        <div>
          <strong>12 款</strong>
          <span>每日手作小菜</span>
        </div>
        <div>
          <strong>炭火</strong>
          <span>桌边现烤</span>
        </div>
        <div>
          <strong>2-8 人</strong>
          <span>聚餐包间</span>
        </div>
      </section>

      <section id="menu" className="section">
        <div className="section-heading">
          <p className="eyebrow">Signature Menu</p>
          <h2>招牌韩食</h2>
        </div>

        <div className="dish-grid">
          {featuredDishes.map((dish) => (
            <article className="dish-card" key={dish.name}>
              <div className="dish-image">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 820px) 100vw, 33vw"
                  className="dish-img"
                />
              </div>
              <div className="dish-body">
                <div>
                  <p>{dish.korean}</p>
                  <h3>{dish.name}</h3>
                </div>
                <strong>{dish.price}</strong>
                <span>{dish.detail}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="small-plates" aria-label="更多小食">
          {smallPlates.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section id="story" className="story">
        <div className="story-image" aria-hidden="true">
          <Image
            src="https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=1200&q=85"
            alt=""
            fill
            sizes="(max-width: 820px) 100vw, 45vw"
            className="story-img"
          />
        </div>

        <div className="story-copy">
          <p className="eyebrow">Our Table</p>
          <h2>像在首尔巷口吃一顿热饭</h2>
          <p>
            厨房每天发酵泡菜、炖牛骨汤、切配烤肉。空间不做夸张装饰，只保留木桌、
            暖光和开放式烤炉，让朋友聚餐、下班小酌都轻松自在。
          </p>
          <dl>
            <div>
              <dt>午市套餐</dt>
              <dd>周一至周五 11:30 - 14:00</dd>
            </div>
            <div>
              <dt>晚市烤肉</dt>
              <dd>建议提前 1 天预约靠窗桌</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="booking" className="booking">
        <div>
          <p className="eyebrow">Reservation</p>
          <h2>今晚留一张热桌</h2>
          <p>电话：010-8826-0917 · 微信：seoul-table</p>
        </div>

        <form className="booking-form">
          <label>
            姓名
            <input type="text" placeholder="您的称呼" />
          </label>
          <label>
            人数
            <select defaultValue="2">
              <option value="2">2</option>
              <option value="3-4">3-4</option>
              <option value="5-6">5-6</option>
              <option value="7+">7 人以上</option>
            </select>
          </label>
          <label>
            日期
            <input type="date" />
          </label>
          <button type="button">提交预约</button>
        </form>
      </section>
    </main>
  );
}
