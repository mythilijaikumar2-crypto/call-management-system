import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineLogout } from 'react-icons/hi';
import './LogoutModal.css';

const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3, ease: 'easeInOut' } },
    exit: { opacity: 0, transition: { duration: 0.25, ease: 'easeInOut' } }
};

const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 10 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] }
    },
    exit: {
        opacity: 0,
        scale: 0.85,
        y: 8,
        transition: { duration: 0.25, ease: 'easeInOut' }
    }
};

export default function LogoutModal({ isOpen, onCancel, onConfirm }) {
    // ESC key support
    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') onCancel();
    }, [onCancel]);

    // Lock body scroll & listen for ESC when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, handleKeyDown]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="logout-modal-overlay"
                    variants={overlayVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    onClick={onCancel}
                >
                    <motion.div
                        className="logout-modal"
                        variants={modalVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="logout-modal-accent" />

                        <div className="logout-modal-body">
                            <motion.div
                                className="logout-modal-icon"
                                initial={{ rotate: -20, scale: 0 }}
                                animate={{ rotate: 0, scale: 1 }}
                                transition={{ delay: 0.15, duration: 0.4, type: 'spring', stiffness: 200 }}
                            >
                                <HiOutlineLogout />
                            </motion.div>

                            <h2 className="logout-modal-title">Confirm Logout</h2>
                            <p className="logout-modal-message">
                                Are you sure you want to logout? You will need to sign in again to access your account.
                            </p>
                        </div>

                        <div className="logout-modal-actions">
                            <motion.button
                                className="logout-modal-btn logout-modal-btn-cancel"
                                onClick={onCancel}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Cancel
                            </motion.button>
                            <motion.button
                                className="logout-modal-btn logout-modal-btn-confirm"
                                onClick={onConfirm}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                <HiOutlineLogout /> Logout
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
