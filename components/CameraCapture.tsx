"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { FaCamera, FaTimes, FaRedo, FaCheck } from "react-icons/fa";
import { toast } from "react-hot-toast";

interface CameraCaptureProps {
    onCapture: (file: File) => void;
    onClose: () => void;
    label?: string;
}

export default function CameraCapture({ onCapture, onClose, label = "Take Photo" }: CameraCaptureProps) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    // Start Camera
    const startCamera = useCallback(async () => {
        setError(null);
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "environment", // Prefer back camera on mobile
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                }
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            setError("Camera access denied. Please allow camera permissions to continue.");
            toast.error("Could not access camera");
        }
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        startCamera();
        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const takePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext("2d");

            if (context) {
                // Set canvas dimensions to match video
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;

                // Draw video frame to canvas
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                // Convert to data URL for preview
                const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
                setCapturedImage(dataUrl);

                // Stop stream once captured to save battery/resource
                // if (stream) {
                //     stream.getTracks().forEach(track => track.stop());
                // }
            }
        }
    };

    const confirmPhoto = () => {
        if (capturedImage) {
            // Convert Data URL to File object
            fetch(capturedImage)
                .then(res => res.blob())
                .then(blob => {
                    const file = new File([blob], `capture_${Date.now()}.jpg`, { type: "image/jpeg" });
                    onCapture(file);
                });
        }
    };

    const retakePhoto = () => {
        setCapturedImage(null);
        // If we stopped the stream, restart it? Currently I kept it running.
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    };

    return (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center sm:p-4">
            <div className="relative w-full max-w-2xl h-full sm:h-auto bg-black sm:bg-[#1a1a1a] sm:rounded-3xl overflow-hidden flex flex-col">

                {/* header */}
                <div className="absolute top-0 left-0 right-0 p-4 z-10 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
                    <span className="text-white font-bold">{label}</span>
                    <button
                        onClick={onClose}
                        className="bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Viewport */}
                <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
                    {error ? (
                        <div className="text-center p-6">
                            <p className="text-red-400 mb-4">{error}</p>
                            <button
                                onClick={startCamera}
                                className="px-4 py-2 bg-white/10 rounded-full text-white text-sm"
                            >
                                Retry
                            </button>
                        </div>
                    ) : (
                        <>
                            {capturedImage ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img src={capturedImage} alt="Captured" className="w-full h-full object-contain" />
                            ) : (
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    className="w-full h-full object-cover sm:object-contain"
                                ></video>
                            )}
                        </>
                    )}
                    <canvas ref={canvasRef} className="hidden" />
                </div>

                {/* Controls */}
                <div className="p-6 bg-[#1a1a1a] flex items-center justify-center gap-8">
                    {capturedImage ? (
                        <>
                            <button
                                onClick={retakePhoto}
                                className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors"
                            >
                                <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center text-lg">
                                    <FaRedo />
                                </div>
                                <span className="text-xs">Retake</span>
                            </button>

                            <button
                                onClick={confirmPhoto}
                                className="flex flex-col items-center gap-1 text-[#5D7DF3] hover:text-blue-400 transition-colors transform scale-110"
                            >
                                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-2xl shadow-lg shadow-[#5D7DF3]/20">
                                    <FaCheck className="text-[#5D7DF3]" />
                                </div>
                                <span className="text-xs font-bold">Use Photo</span>
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={takePhoto}
                            disabled={!!error}
                            className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center p-1 cursor-pointer hover:bg-white/10 transition-colors"
                        >
                            <div className="w-full h-full bg-white rounded-full animate-pulse" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
