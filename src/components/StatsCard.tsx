import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  icon: LucideIcon;
  number: string;
  label: string;
  delay?: number;
}

export default function StatsCard({ icon: Icon, number, label, delay = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="text-center group"
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-4 group-hover:bg-white/20 transition-all duration-300"
      >
        <Icon className="h-8 w-8 text-white" />
      </motion.div>
      <motion.div
        initial={{ scale: 0.8 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
        className="text-3xl font-bold text-white mb-2"
      >
        {number}
      </motion.div>
      <div className="text-white/60 group-hover:text-white/80 transition-colors duration-300">
        {label}
      </div>
    </motion.div>
  );
}
