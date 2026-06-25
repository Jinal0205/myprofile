import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface StatItem {
  label: string;
  targetValue: number;
  suffix: string;
  prefix?: string;
  decimal?: boolean;
}

const stats: StatItem[] = [
  { label: "BCA Grade Point", targetValue: 9.0, suffix: "+", decimal: true },
  { label: "Internship Hours", targetValue: 120, suffix: "+" },
  { label: "AI & Data Projects", targetValue: 5, suffix: "+" },
  { label: "Industry Credentials", targetValue: 5, suffix: "+" }
];

function Counter({ item }: { item: StatItem }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500; // ms
    const increment = item.targetValue / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= item.targetValue) {
        clearInterval(timer);
        setCount(item.targetValue);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [item]);

  return (
    <span className="font-display font-extrabold text-3xl md:text-4xl text-primary">
      {item.prefix}
      {item.decimal ? count.toFixed(1) : Math.floor(count)}
      {item.suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-12 max-w-4xl mx-auto">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
          className="glass-card rounded-2xl p-6 text-center shadow-xs border border-slate-100 hover:shadow-md transition-shadow flex flex-col justify-center items-center"
        >
          <Counter item={stat} />
          <span className="text-xs md:text-sm font-sans font-medium text-slate-500 mt-2">
            {stat.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
