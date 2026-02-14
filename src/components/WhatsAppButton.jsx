import { motion } from 'framer-motion';

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.914 15.914 0 0 0 16.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.35 22.606c-.39 1.1-1.932 2.014-3.164 2.28-.844.18-1.946.322-5.656-1.216-4.748-1.966-7.804-6.78-8.038-7.094-.226-.314-1.886-2.512-1.886-4.792s1.194-3.4 1.618-3.866c.39-.43.922-.644 1.432-.644.178 0 .338.01.482.016.424.018.636.042.916.712.35.836 1.204 2.926 1.306 3.14.104.214.208.498.068.796-.13.306-.244.442-.458.69-.214.248-.418.438-.632.706-.196.232-.416.48-.172.914.244.428 1.084 1.786 2.328 2.894 1.6 1.424 2.878 1.882 3.354 2.076.39.16.854.126 1.11-.148.322-.35.72-.928 1.124-1.498.288-.406.652-.458 1.076-.288.428.164 2.712 1.278 3.176 1.51.464.232.772.35.886.54.11.19.11 1.104-.28 2.204z" />
    </svg>
  );
}

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/922134520584?text=Hello!%20I%20am%20interested%20in%20Meritorious%20High%20Schools."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#1DA851] transition-colors"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </motion.a>
  );
}
