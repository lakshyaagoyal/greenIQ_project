import React from "react";
import { motion } from "framer-motion";

/**
 * AnimatedPage — wraps page content with fade + slide-up transition.
 * Exit animation requires AnimatePresence in the parent.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content to animate
 * @param {string} props.className - Additional CSS classes
 */
const AnimatedPage = ({ children, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default AnimatedPage;
