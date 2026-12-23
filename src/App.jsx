
import { useState } from 'react'
import './App.css'

const services = [
  { name: 'Мужская стрижка', description: 'Индивидуальный стиль и идеальная форма', price: '1 500 ₽', time: '45 мин' },
  { name: 'Стрижка бороды', description: 'Аккуратная форма и профессиональный уход', price: '900 ₽', time: '30 мин' },
  { name: 'Стрижка + борода', description: 'Полный комплекс для безупречного образа', price: '2 100 ₽', time: '75 мин' },
  { name: 'Королевское бритьё', description: 'Традиционный ритуал горячим полотенцем', price: '1 200 ₽', time: '40 мин' },
]

const masters = [
  { name: 'Александр', role: 'ТОП-барбер', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600' },
  { name: 'Максим', role: 'Старший барбер', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600' },
  { name: 'Дмитрий', role: 'Барбер', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600' },
]

function App() {
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handlePhoneChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '')
    let value = digits

    if (digits.startsWith('8')) {
      value = '7' + digits.slice(1)
    } else if (digits && !digits.startsWith('7')) {
      value = '7' + digits
    }

    value = value.slice(0, 11)

    let formatted = ''
    if (value.length > 0) formatted = '+7'
    if (value.length > 1) formatted += ' (' + value.slice(1, 4)
    if (value.length >= 4) formatted += ')'
    if (value.length > 4) formatted += ' ' + value.slice(4, 7)
    if (value.length > 7) formatted += '-' + value.slice(7, 9)
    if (value.length > 9) formatted += '-' + value.slice(9, 11)

    setPhone(formatted)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const digits = phone.replace(/\D/g, '')

    if (digits.length !== 11) {
      alert('Пожалуйста, введите корректный номер телефона.')
      return
    }

    setSubmitted(true)
  }

  return (
    <div className="site">
      <header className="header">
        <a href="#home" className="logo">
          BARBER<span>STUDIO</span>
        </a>

        <nav>
          <a href="#services">Услуги</a>
          <a href="#masters">Мастера</a>
          <a href="#gallery">Галерея</a>
          <a href="#contacts">Контакты</a>
        </nav>

        <a href="#booking" className="header-button">Записаться</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">МУЖСКАЯ ПАРИКМАХЕРСКАЯ · С 2018 ГОДА</p>
            <h1>ТВОЙ СТИЛЬ.<br /><span>ТВОИ ПРАВИЛА.</span></h1>
            <p className="hero-description">
              Место, где создают характер. Профессиональные барберы,
              атмосфера настоящего мужского клуба и внимание к каждой детали.
            </p>
            <div className="hero-actions">
              <a href="#booking" className="gold-button">Записаться на стрижку ↗</a>
              <a href="#services" className="text-button">Наши услуги</a>
            </div>
            <div className="hero-stats">
              <div><strong>8+</strong><span>лет опыта</span></div>
              <div><strong>3K+</strong><span>довольных клиентов</span></div>
              <div><strong>4.9</strong><span>средняя оценка</span></div>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200"
              alt="Интерьер современного барбершопа"
            />
            <div className="image-label">EST. 2018 — PREMIUM BARBERSHOP</div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ЧТО МЫ ПРЕДЛАГАЕМ</p>
              <h2>НАШИ <span>УСЛУГИ</span></h2>
            </div>
            <p>Безупречный результат начинается<br />с внимания к деталям.</p>
          </div>

          <div className="service-list">
            {services.map((service, index) => (
              <article className="service-card" key={service.name}>
                <span className="service-number">0{index + 1}</span>
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>
                <span className="service-time">{service.time}</span>
                <strong className="service-price">{service.price}</strong>
                <a href="#booking" aria-label={`Записаться: ${service.name}`}>↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="masters section" id="masters">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ЛЮДИ, КОТОРЫЕ СОЗДАЮТ СТИЛЬ</p>
              <h2>НАШИ <span>МАСТЕРА</span></h2>
            </div>
          </div>
          <div className="master-grid">
            {masters.map((master) => (
              <article className="master-card" key={master.name}>
                <img src={master.image} alt={master.name} />
                <div>
                  <h3>{master.name}</h3>
                  <p>{master.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery section" id="gallery">
          <div className="section-heading">
            <div>
              <p className="eyebrow">НАША АТМОСФЕРА</p>
              <h2>МЕСТО С <span>ХАРАКТЕРОМ</span></h2>
            </div>
          </div>
          <div className="gallery-grid">
            <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900" alt="Рабочее место барбера" />
            <img src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=900" alt="Мужская стрижка" />
            <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900" alt="Барбер за работой" />
          </div>
        </section>

        <section className="booking section" id="booking">
          <div className="booking-info">
            <p className="eyebrow">ТВОЙ НОВЫЙ ОБРАЗ НАЧИНАЕТСЯ ЗДЕСЬ</p>
            <h2>ПОРА<br /><span>ОБНОВИТЬ</span><br />СТИЛЬ.</h2>
            <p>Оставь заявку, и мы поможем подобрать удобное время для визита.</p>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            {submitted ? (
              <div className="booking-success">
                <div className="success-icon">✓</div>
                <h3>ЗАЯВКА ПРИНЯТА!</h3>
                <p>Спасибо за интерес к Barber Studio.</p>
                <p>Это демонстрационная форма. Реальная запись пока не выполняется.</p>
                <button
                  type="button"
                  className="gold-button"
                  onClick={() => {
                    setSubmitted(false)
                    setPhone('')
                  }}
                >
                  Новая заявка
                </button>
              </div>
            ) : (
              <>
                <label>
                  Ваше имя
                  <input type="text" placeholder="Как к вам обращаться?" required />
                </label>

                <label>
                  Номер телефона
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={handlePhoneChange}
                    required
                  />
                </label>

                <label>
                  Услуга
                  <select defaultValue="" required>
                    <option value="" disabled>Выберите услугу</option>
                    {services.map((service) => (
                      <option key={service.name} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Дата записи
                  <input
                    type="date"
                    min={new Date().toLocaleDateString('en-CA')}
                    required
                  />
                </label>

                <label>
                  Время записи
                  <select defaultValue="" required>
                    <option value="" disabled>Выберите время</option>
                    {['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'].map((time) => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                </label>

                <button type="submit" className="gold-button">
                  Оставить заявку ↗
                </button>

                <small>
                  Демонстрационная форма. Данные не отправляются и не сохраняются.
                </small>
              </>
            )}
          </form>
        </section>
      </main>

      <footer className="footer" id="contacts">
        <a href="#home" className="logo">BARBER<span>STUDIO</span></a>
        <p>Ежедневно: 10:00 — 22:00</p>
        <p>Москва · Демонстрационный проект</p>
        <a href="#home">Наверх ↑</a>
        <div className="footer-bottom">© 2026 BARBER STUDIO. DEMO PROJECT.</div>
      </footer>
    </div>
  )
}

export default App
