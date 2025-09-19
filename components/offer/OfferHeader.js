 


 

 import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

export default function DigitalBundlePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue via-purple to-pink flex items-center justify-center p-6">
      {/* Floating card with smooth hover effect */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        whileHover={{ y: -5 }} // slight floating on hover
        className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl p-8 max-w-4xl w-full text-white border border-white/20"
      >
        {/* Heading with bounce entrance */}
        <motion.h1
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 10 }}
          className="text-3xl md:text-4xl font-extrabold text-center mb-6"
        >
          🔥🎁 ডিজিটাল প্রোডাক্ট কালেকশন মেগা বান্ডেল – মাত্র 99 টাকা! ১,৫০,০০০+রিসোর্স 🎁🔥
        </motion.h1>

        {/* Intro text with fade-up */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center text-lg md:text-xl leading-relaxed mb-6"
        >
          আপনার ডিজিটাল কাজ অথবা ব্যবসার জন্য যা যা দরকার – সব একসাথে পাচ্ছেন একটি অসাধারণ প্যাকেজে।
          গ্রাফিক্স থেকে শুরু করে ফন্টস, সফটওয়্যার, প্রিমিয়াম কোর্স, মোবাইল অ্যাপস, টেমপ্লেট – সবকিছু একসাথে এক দামে।
        </motion.p>

        {/* List with staggered animation */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="space-y-4"
        >
          {[
            "6+ Premium Graphics Collections",
            "315+ Ready Microsoft Word Files & Legal Docs",
            "750+ English & Bangla Fonts + 150+ Exclusive Bangla Fonts",
            "Avro Keyboard, MS Office 2010 Pro Plus ও প্রয়োজনীয় সফটওয়্যার",
            "Photoshop, Illustrator, MS Office, Video Editing, Mobile Design & Photography সহ Premium Courses",
            "IMO Pro, Truecaller Pro, Capcut Pro (Android + PC) সহ Pro Mobile Apps",
            "500+ Laravel Website + Landing Page",
            "3000+ Whiteboard JPGs, Sound Effects, PLP Files ও Video Pack",
            "Certificate Templates Collections",
          ].map((item, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: { opacity: 1, x: 0 },
              }}
              className="flex items-start gap-2"
            >
              <FiCheckCircle className="text-green mt-1" />
              <span className="text-lg">{item}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bonus section */}
        <div className="mt-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold mb-4"
          >
            💥 এর সাথে আরও পাচ্ছেন বোনাসে
          </motion.h2>

          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } },
            }}
            className="space-y-2"
          >
            {[
              "1000+ Viral Hook Bundle",
              "15 Premium Android Software (Lifetime)",
              "70+ Bangla Landing Page Templates + ভিডিও টিউটোরিয়াল",
              "9000+ PowerPoint ও 1000+ Excel Templates",
              "25+ Premium Combo Courses (Ramadan Special)",
              "Facebook & YouTube Monetization Masterclass",
              "MayaJal’s YouTube Secret Course",
              "Visa Processing & Air Ticketing Master Course",
              "Truecaller Premium Gold Lifetime",
              "1,50,000+ Copyright Free Premium Reels",
            ].map((bonus, i) => (
              <motion.li
                key={i}
                variants={{
                  hidden: { opacity: 0, x: 30 },
                  visible: { opacity: 1, x: 0 },
                }}
                className="flex items-center justify-center gap-2"
              >
                <FiCheckCircle className="text-yellow-300" /> {bonus}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* CTA with pulse + hover bounce */}
        <motion.div className="mt-8 text-center">
          <motion.a
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: 1.5,
              ease: "easeInOut",
            }}
            href="https://prodigitaltech.shop"
            className="bg-gradient-to-r from-green to-green/80 text-white font-bold py-3 px-6 rounded-xl shadow-lg"
          >
            🛍️ অর্ডার করতে এখানে ক্লিক করুন
          </motion.a>

          <p className="mt-2 text-sm">Whatsapp- 01331669152</p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://drive.google.com/drive/folders/1iW4srK1OvElBDGWUgaKjEYbRE2k5q8-M"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-blue-200 underline"
          >
            🎥 ডেমো দেখতে এখানে ক্লিক করুন
          </motion.a>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center text-sm mt-6 opacity-80"
        >
          👉 যারা ডিজিটাল প্রোডাক্ট নিয়ে ব্যবসা শুরু করতে চান অথবা নিজের কাজের জন্য সবকিছু এক জায়গায় চান – তাদের জন্য এটি একটি গেম চেঞ্জার প্যাকেজ।
        </motion.p>
      </motion.div>
    </div>
  );
}
