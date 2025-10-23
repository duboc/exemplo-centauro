import React, { useState, useCallback } from 'react';
import RegistrationForm from './components/RegistrationForm';
import CameraCapture from './components/CameraCapture';
import ResultDisplay from './components/ResultDisplay';
import type { FormData } from './types';
import { AppStep } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.REGISTRATION);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleRegistrationSuccess = useCallback((data: FormData) => {
    setFormData(data);
    setStep(AppStep.CAMERA);
  }, []);

  const handleCaptureSuccess = useCallback((original: string, generated: string) => {
    setOriginalImage(original);
    setGeneratedImage(generated);
    setStep(AppStep.RESULT);
  }, []);

  const handleRestart = useCallback(() => {
    setStep(AppStep.REGISTRATION);
    setFormData(null);
    setOriginalImage(null);
    setGeneratedImage(null);
  }, []);
  
  const renderStep = () => {
    switch (step) {
      case AppStep.REGISTRATION:
        return <RegistrationForm onSuccess={handleRegistrationSuccess} />;
      case AppStep.CAMERA:
        if (!formData) {
            handleRestart();
            return null;
        }
        return <CameraCapture onCaptureSuccess={handleCaptureSuccess} formData={formData} />;
      case AppStep.RESULT:
        if (!originalImage || !generatedImage || !formData) {
            handleRestart();
            return null;
        }
        return <ResultDisplay originalImage={originalImage} generatedImage={generatedImage} onRestart={handleRestart} formData={formData} />;
      default:
        return <RegistrationForm onSuccess={handleRegistrationSuccess} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center justify-center p-4 font-sans">
        <header className="w-full max-w-4xl text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-black text-centauro-red uppercase tracking-wider">
                Centauro Fan Cam
            </h1>
            <p className="text-gray-600 mt-2">Torne-se parte do time. Cadastro e edição de imagem com IA.</p>
        </header>
        <main className="w-full flex justify-center">
            {renderStep()}
        </main>
    </div>
  );
};

export default App;