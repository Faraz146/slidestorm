import { motion, AnimatePresence } from 'framer-motion';
import { useCountdown, isRegistrationOpen } from '@/hooks/useCountdown';
import { Clock } from 'lucide-react';

interface TimeUnitProps {
  value: number;
  label: string;
}

function TimeUnit({ value, label }: TimeUnitProps) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <motion.div
          key={value}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="glass-strong rounded-xl px-4 py-3 sm:px-6 sm:py-4 min-w-[60px] sm:min-w-[80px] text-center"
        >
          <span className="text-2xl sm:text-4xl md:text-5xl font-bold text-white">
            {value.toString().padStart(2, '0')}
          </span>
        </motion.div>
      </div>
      <span className="text-xs sm:text-sm text-gray-400 mt-2 uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

function ColonSeparator() {
  return (
    <div className="text-2xl sm:text-4xl md:text-5xl font-bold text-blue-400 colon-pulse px-1 sm:px-2">
      :
    </div>
  );
}

export function CountdownTimer() {
  const { days, hours, minutes, seconds, expired } = useCountdown();
  const registrationOpen = isRegistrationOpen();

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {registrationOpen && !expired ? (
          <motion.div
            key="timer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-2 mb-4 text-blue-400">
              <Clock className="w-5 h-5" />
              <span className="text-sm sm:text-base font-medium uppercase tracking-wider">
                Registrations end in
              </span>
            </div>
            
            <div className="flex items-start justify-center gap-1 sm:gap-2">
              <TimeUnit value={days} label="Days" />
              <ColonSeparator />
              <TimeUnit value={hours} label="Hours" />
              <ColonSeparator />
              <TimeUnit value={minutes} label="Mins" />
              <ColonSeparator />
              <TimeUnit value={seconds} label="Secs" />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="closed"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center"
          >
            <div className="glass-strong rounded-2xl px-8 py-6 inline-block">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2">
                Registrations Closed
              </h3>
              <p className="text-gray-400 text-base sm:text-lg">
                Stay tuned for <span className="text-blue-400 font-semibold">SLIDE STORM 2.0</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
