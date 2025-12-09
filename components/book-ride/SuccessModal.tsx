import { FaTimes } from "react-icons/fa";

interface SuccessModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export default function SuccessModal({ isOpen, onClose, onConfirm }: SuccessModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-[#E0E7FF] w-full max-w-md rounded-3xl p-8 relative shadow-2xl mx-4">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 w-6 h-6 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
                >
                    <FaTimes className="text-xs" />
                </button>

                {/* Content */}
                <div className="text-center mt-4 mb-8">
                    <h2 className="text-3xl font-bold text-[#110028] leading-tight">
                        Your Job has been Posted.
                    </h2>
                </div>

                {/* Buttons */}
                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={onClose}
                        className="w-32 py-2.5 rounded-xl border border-[#5D7DF3] text-black font-bold hover:bg-blue-50 transition-colors bg-transparent"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="w-32 py-2.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                    >
                        OK
                    </button>
                </div>
            </div>
        </div>
    );
}
