import { motion } from "framer-motion";
import { WHATSAPP_BUILD_URL } from "../utils/contactLinks.js";

export default function MagneticButton({ children, light = false, href = WHATSAPP_BUILD_URL }) {
  return (
    <motion.a
      href={href}
      className={`magnetic-button ${light ? "magnetic-button--light" : ""}`}
      whileHover={{ y: -3, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
    >
      <span>{children}</span>
    </motion.a>
  );
}
