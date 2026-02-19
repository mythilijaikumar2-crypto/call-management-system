import CountUp from 'react-countup';
import { motion } from 'framer-motion';

export default function StatCard({ icon, label, value, color = 'green', delay = 0 }) {
    return (
        <motion.div
            className={`stat-card ${color}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: delay * 0.1, ease: 'easeOut' }}
        >
            <div className={`stat-icon ${color}`}>
                {icon}
            </div>
            <div className="stat-info">
                <div className="stat-value">
                    <CountUp end={value} duration={2} delay={delay * 0.15} />
                </div>
                <div className="stat-label">{label}</div>
            </div>
        </motion.div>
    );
}
