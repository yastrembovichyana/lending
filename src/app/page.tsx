'use client';

import { motion } from 'framer-motion';
import { 
  Bot, 
  MessageCircle, 
  Heart, 
  Camera, 
  ArrowRight, 
  Star,
  Users,
  Zap,
  Shield,
  Sparkles
} from 'lucide-react';
import StatsCard from '@/components/StatsCard';
import ProjectCard from '@/components/ProjectCard';

const projects = [
  {
    name: 'SilentAskAnon',
    description: 'Бот для анонимных вопросов',
    icon: MessageCircle,
    color: 'from-blue-500 to-purple-600',
    features: ['Анонимность', 'Безопасность', 'Простота'],
    telegram: '@SilentAskAnon_bot'
  },
  {
    name: 'Life Balance Bot',
    description: 'Психо-карточки для баланса жизни',
    icon: Heart,
    color: 'from-pink-500 to-red-500',
    features: ['Психология', 'Мотивация', 'Развитие'],
    telegram: '@Balance_LifeBot'
  },
  {
    name: 'Taissiya Curver Bot',
    description: 'Рандомный юмор для чатов',
    icon: Sparkles,
    color: 'from-yellow-400 to-orange-500',
    features: ['Юмор', 'Развлечения', 'Активность'],
    telegram: '@taissiya_curver_bot'
  },
  {
    name: 'Shutter Counter Bot',
    description: 'Счетчик срабатываний затвора камеры',
    icon: Camera,
    color: 'from-green-400 to-teal-500',
    features: ['Фотография', 'Статистика', 'Профессионалы'],
    telegram: 'В разработке'
  }
];

const stats = [
  { number: '4', label: 'Проекта', icon: Bot },
  { number: '1000+', label: 'Пользователей', icon: Users },
  { number: '24/7', label: 'Доступность', icon: Zap },
  { number: '100%', label: 'Безопасность', icon: Shield }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative z-10">
        <nav className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-white"
            >
              WhereIsMain
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-white/80"
            >
              <a 
                href="https://t.me/Where_is_main" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                @Where_is_main
              </a>
            </motion.div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Инновационные
              </span>
              <br />
              Telegram боты
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-12 leading-relaxed">
              Создаю умные решения для общения, психологии, развлечений и профессиональных задач
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="https://t.me/Where_is_main"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-2xl"
              >
                Написать в Telegram
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-20 left-10 text-purple-400/20"
        >
          <Star className="h-8 w-8" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-40 right-20 text-pink-400/20"
        >
          <Star className="h-6 w-6" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatsCard
                key={stat.label}
                icon={stat.icon}
                number={stat.number}
                label={stat.label}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Мои проекты
            </h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Каждый бот создан с любовью и вниманием к деталям, чтобы сделать вашу жизнь проще и интереснее
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.name}
                {...project}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Готовы попробовать?
            </h2>
            <p className="text-xl text-white/80 mb-12">
              Присоединяйтесь к тысячам пользователей, которые уже оценили качество моих ботов
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="https://t.me/Where_is_main"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full text-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-2xl"
                >
                  Связаться со мной
                  <MessageCircle className="ml-2 h-5 w-5" />
                </a>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href="https://t.me/SilentAskAnon_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-white/10 text-white font-semibold rounded-full text-lg hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  Попробовать бота
                  <Bot className="ml-2 h-5 w-5" />
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="container mx-auto px-6 text-center">
          <div className="text-white/60 mb-4">
            © 2024 WhereIsMain. Все права защищены.
          </div>
          <div className="text-white/40 text-sm">
            Создано с ❤️ для лучшего интернета
          </div>
        </div>
      </footer>
    </div>
  );
}
