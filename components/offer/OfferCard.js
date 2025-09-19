
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function OfferCard() {
  // countdown timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 22,
    minutes: 25,
    seconds: 29,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="container my-5"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="row justify-content-center">
        <div className="col-md-6 text-center p-4 border rounded shadow-sm bg-light">
          <motion.h4
            className="text-danger text-decoration-line-through"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            Regular Price: ১৫০০/= টাকা
          </motion.h4>

          <motion.h3
            className="text-success fw-bold"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            আজকের জন্য মাত্র ৪৯০/= টাকা
          </motion.h3>

          <div className="d-flex justify-content-center gap-3 my-3">
            <motion.div whileHover={{ scale: 1.1 }} className="bg-white p-3 rounded">
              <h5>{timeLeft.hours}</h5><small>Hours</small>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} className="bg-white p-3 rounded">
              <h5>{timeLeft.minutes}</h5><small>Minutes</small>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} className="bg-white p-3 rounded">
              <h5>{timeLeft.seconds}</h5><small>Seconds</small>
            </motion.div>
          </div>

          <motion.a
            href="#"
            className="btn btn-primary btn-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            অর্ডার করতে চাই
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}