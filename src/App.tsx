import { useState } from 'react'
import { Ship, Anchor, Waves, Phone, Mail, MapPin, ChevronRight, Menu, X } from 'lucide-react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const services = [
    {
      icon: <Ship className="w-12 h-12 text-sky-500" />,
      title: "Снабжение судов",
      description: "Комплексное снабжение судов продовольствием, техническими средствами и расходными материалами в портах Черного моря."
    },
    {
      icon: <Anchor className="w-12 h-12 text-sky-500" />,
      title: "Портовые услуги",
      description: "Организация швартовки, бункеровки, приема отходов и других портовых операций для судов любого типа."
    },
    {
      icon: <Waves className="w-12 h-12 text-sky-500" />,
      title: "Логистика и доставка",
      description: "Оперативная доставка грузов и запасных частей на борт судна с использованием собственного транспорта."
    }
  ]

  const ports = [
    "Новороссийск",
    "Туапсе",
    "Тамань",
    "Кавказ",
    "Ростов-на-Дону",
    "Азов"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-slate-900 text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Ship className="w-8 h-8 text-sky-400" />
              <span className="text-xl font-bold">RF4-PORTS</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#about" className="hover:text-sky-400 transition-colors">О компании</a>
              <a href="#services" className="hover:text-sky-400 transition-colors">Услуги</a>
              <a href="#ports" className="hover:text-sky-400 transition-colors">Порты</a>
              <a href="#contact" className="hover:text-sky-400 transition-colors">Контакты</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <a href="tel:+79991234567" className="flex items-center space-x-2 hover:text-sky-400 transition-colors">
                <Phone className="w-4 h-4" />
                <span>+7 (999) 123-45-67</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-slate-700 mt-4">
              <div className="flex flex-col space-y-4">
                <a href="#about" className="hover:text-sky-400 transition-colors" onClick={() => setIsMenuOpen(false)}>О компании</a>
                <a href="#services" className="hover:text-sky-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Услуги</a>
                <a href="#ports" className="hover:text-sky-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Порты</a>
                <a href="#contact" className="hover:text-sky-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Контакты</a>
                <a href="tel:+79991234567" className="flex items-center space-x-2 hover:text-sky-400 transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+7 (999) 123-45-67</span>
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Снабжение судов в портах Черного моря
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Комплексное обслуживание судовладельцев и операторов. Оперативность, надежность и профессионализм.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact" 
                className="bg-sky-500 hover:bg-sky-600 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 inline-flex items-center justify-center"
              >
                Оставить заявку
                <ChevronRight className="w-5 h-5 ml-2" />
              </a>
              <a 
                href="#services" 
                className="border-2 border-white hover:bg-white hover:text-slate-900 text-white px-8 py-4 rounded-lg font-semibold transition-all inline-flex items-center justify-center"
              >
                Наши услуги
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
              О компании
            </h2>
            <div className="prose prose-lg mx-auto text-slate-600">
              <p className="mb-6">
                Компания RF4-PORTS специализируется на комплексном снабжении и обслуживании судов в портах Черного и Азовского морей. Мы работаем с судовладельцами, операторами и агентами со всего мира.
              </p>
              <p className="mb-6">
                Наш опыт позволяет решать самые сложные задачи по снабжению судов в кратчайшие сроки. Мы гарантируем качество продукции, соблюдение сроков доставки и конкурентные цены.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <div className="text-4xl font-bold text-sky-500 mb-2">10+</div>
                  <div className="text-slate-600">лет опыта</div>
                </div>
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <div className="text-4xl font-bold text-sky-500 mb-2">500+</div>
                  <div className="text-slate-600">обслуженных судов</div>
                </div>
                <div className="text-center p-6 bg-slate-50 rounded-lg">
                  <div className="text-4xl font-bold text-sky-500 mb-2">24/7</div>
                  <div className="text-slate-600">поддержка</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            Наши услуги
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ports Section */}
      <section id="ports" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">
            Порты обслуживания
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {ports.map((port, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-3 p-4 bg-slate-50 rounded-lg hover:bg-sky-50 transition-colors"
                >
                  <MapPin className="w-5 h-5 text-sky-500 flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{port}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Связаться с нами
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-6">Контактная информация</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-sky-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium">Телефон</div>
                      <a href="tel:+79991234567" className="text-slate-300 hover:text-sky-400 transition-colors">
                        +7 (999) 123-45-67
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-sky-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium">Email</div>
                      <a href="mailto:info@rf4-ports.ru" className="text-slate-300 hover:text-sky-400 transition-colors">
                        info@rf4-ports.ru
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-sky-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-medium">Адрес</div>
                      <div className="text-slate-300">
                        г. Новороссийск, ул. Портовая, 1
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Имя</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Сообщение</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 outline-none transition-all resize-none"
                    placeholder="Ваше сообщение..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-lg font-semibold transition-colors"
                >
                  Отправить заявку
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Ship className="w-6 h-6 text-sky-400" />
              <span className="font-semibold text-white">RF4-PORTS</span>
            </div>
            <div className="text-sm">
              © 2024 RF4-PORTS. Все права защищены.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
