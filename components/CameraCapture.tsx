import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { FormData } from '../types';
import { generateEditedImage } from '../services/geminiService';

interface CameraCaptureProps {
  onCaptureSuccess: (originalImage: string, generatedImage: string) => void;
  formData: FormData;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onCaptureSuccess, formData }) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const getCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
      } catch (err) {
        setError('Camera access was denied. Please allow camera access in your browser settings.');
        console.error('Error accessing camera:', err);
      }
    };
    getCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        setCapturedImage(dataUrl);
        stream?.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }
  }, [stream]);

  const handleRetake = useCallback(() => {
    setCapturedImage(null);
    setError(null);
    const getCamera = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
      } catch (err) {
        setError('Camera access was denied.');
      }
    };
    getCamera();
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!capturedImage) return;
    setIsLoading(true);
    setError(null);
    try {
        const base64Data = capturedImage;
        const generated = await generateEditedImage(base64Data, 'image/jpeg', formData.team);
        onCaptureSuccess(capturedImage, generated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [capturedImage, formData.team, onCaptureSuccess]);

  return (
    <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8 border border-gray-200 text-center">
      <h2 className="text-2xl font-black text-center text-centauro-red uppercase tracking-wide mb-4">Captura de Foto</h2>
      <p className="text-gray-600 mb-6">Centralize seu rosto e capture a melhor foto para a montagem.</p>
      
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">{error}</div>}
      
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden mb-6 border border-gray-300">
        {capturedImage ? (
          <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
        ) : (
          stream && <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
        )}
         {isLoading && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-centauro-red" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-lg mt-4 text-white">Gerando sua imagem de torcedor...</p>
                <p className="text-sm text-gray-300">Isso pode levar alguns instantes.</p>
            </div>
        )}
      </div>
      
      <canvas ref={canvasRef} className="hidden"></canvas>
      
      <div className="flex justify-center space-x-4">
        {!capturedImage && stream && (
          <button onClick={handleCapture} className="px-6 py-3 bg-centauro-red hover:bg-red-700 text-white rounded-md font-bold transition-colors uppercase">
            Capturar Foto
          </button>
        )}
        {capturedImage && !isLoading && (
          <>
            <button onClick={handleRetake} className="px-6 py-3 bg-white text-gray-700 hover:bg-gray-100 border border-gray-300 rounded-md font-bold transition-colors uppercase">
              Tirar Outra
            </button>
            <button onClick={handleGenerate} className="px-6 py-3 bg-centauro-red hover:bg-red-700 text-white rounded-md font-bold transition-colors uppercase">
              Gerar Imagem
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CameraCapture;