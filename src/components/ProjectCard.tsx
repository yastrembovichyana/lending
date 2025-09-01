import { motion } from 'framer-motion';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface ProjectCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  features: string[];
  telegram: string;
  delay?: number;
}

export default function ProjectCard({
  name,
  description,
  icon: Icon,
  color,
  features,
  telegram,
  delay = 0
}: ProjectCardProps) {
  const isInDevelopment = telegram === 'В разработке';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative"
    >
      <div className={`bg-gradient-to-br ${color} p-8 rounded-2xl h-full relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300" />
        <div className="relative z-10">
          <div className="flex items-center mb-6">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="p-3 bg-white/20 rounded-xl mr-4"
            >
              <Icon className="h-8 w-8 text-white" />
            </motion.div>
            <div>
              <h3 className="text-2xl font-bold text-white">{name}</h3>
              <p className="text-white/90">{description}</p>
            </div>
          </div>
          
          <div className="mb-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {features.map((feature, index) => (
                <motion.span
                  key={feature}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: delay + index * 0.1 }}
                  className="px-3 py-1 bg-white/20 text-white text-sm rounded-full hover:bg-white/30 transition-colors duration-300"
                >
                  {feature}
                </motion.span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-white/80 text-sm">
              {telegram}
            </span>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <a
                href={!isInDevelopment ? `https://t.me/${telegram.slice(1)}` : '#'}
                target={!isInDevelopment ? '_blank' : undefined}
                rel={!isInDevelopment ? 'noopener noreferrer' : undefined}
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isInDevelopment
                    ? 'bg-white/20 text-white cursor-not-allowed'
                    : 'bg-white text-gray-900 hover:bg-white/90'
                }`}
              >
                {isInDevelopment ? 'Скоро' : 'Открыть'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
