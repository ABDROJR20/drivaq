import { FaTimes, FaExclamationCircle } from "react-icons/fa";

interface ValidationModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    message: string;
}

export default function ValidationModal({ isOpen, onClose, title = "Missing Information", message }: ValidationModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
            <div className="bg-[#E0E7FF] dark:bg-[#1a1a1a] w-full max-w-sm md:max-w-md rounded-3xl p-6 relative shadow-2xl mx-auto border border-blue-100 dark:border-gray-800 transform transition-all scale-100">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-8 h-8 bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-700 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-red-500 transition-all shadow-sm"
                >
                    <FaTimes className="text-sm" />
                </button>

                <div className="flex flex-col items-center text-center mt-2">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4 shadow-inner">
                        <FaExclamationCircle className="text-3xl text-red-500" />
                    </div>

                    <h2 className="text-xl md:text-2xl font-bold text-[#110028] dark:text-white mb-2">
                        {title}
                    </h2>

                    <p className="text-gray-600 dark:text-gray-400 font-medium text-sm md:text-base leading-relaxed mb-6">
                        {message}
                    </p>
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={onClose}
                        className="w-full py-3 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 text-sm md:text-base tracking-wide"
                    >
                        Got it
                    </button>
                </div>
            </div>
        </div>
    );
}
