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
            <div className="bg-[#E0E7FF] w-full max-w-[90%] md:max-w-md rounded-3xl p-6 md:p-8 relative shadow-2xl mx-auto">

                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 md:top-4 md:right-4 w-6 h-6 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
                >
                    <FaTimes className="text-[10px] md:text-xs" />
                </button>


                <div className="text-center mt-2 mb-6 md:mt-4 md:mb-8">
                    <h2 className="text-xl md:text-3xl font-bold text-[#110028] leading-tight">
                        Your Job has been Posted.
                    </h2>
                </div>


                <div className="flex items-center justify-center gap-3 md:gap-4">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2 md:py-2.5 rounded-xl border border-[#5D7DF3] text-black font-bold hover:bg-blue-50 transition-colors bg-transparent text-sm md:text-base"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-2 md:py-2.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20 text-sm md:text-base"
                    >
                        OK
                    </button>
                </div>
            </div>
        </div>
    );
}
