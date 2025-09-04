
import React, { useState, useCallback } from 'react';
import { FormData, GeneratedContent } from './types';
import { generateBlogContent, generateHeaderImage } from './services/geminiService';
import StepIndicator from './components/StepIndicator';
import Step1Topic from './components/steps/Step1Topic';
import Step2Architecture from './components/steps/Step2Architecture';
import Step3Humanization from './components/steps/Step3Humanization';
import Step4Visuals from './components/steps/Step4Visuals';
import Step5Review from './components/steps/Step5Review';
import Button from './components/common/Button';
import Spinner from './components/common/Spinner';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    topic: '',
    keywords: '',
    wordCount: '1000 words',
    contentType: 'Tutorial',
    tone: 'Casual',
    generateImage: true,
    imagePrompt: '',
  });
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  }, []);

  const handleNextStep = () => setCurrentStep(prev => Math.min(prev + 1, 5));
  const handlePrevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  const handleReset = () => {
    setCurrentStep(1);
    setGeneratedContent(null);
    setError(null);
    setFormData({
      topic: '',
      keywords: '',
      wordCount: '1000 words',
      contentType: 'Tutorial',
      tone: 'Casual',
      generateImage: true,
      imagePrompt: '',
    });
  }

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    try {
      const textPromise = generateBlogContent(formData);
      const imagePromise = formData.generateImage ? generateHeaderImage(formData.imagePrompt || `A blog header image for an article about: ${formData.topic}`) : Promise.resolve(null);
      
      const [textContent, imageContent] = await Promise.all([textPromise, imagePromise]);

      setGeneratedContent({ ...textContent, image: imageContent });
      setCurrentStep(6);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1Topic formData={formData} handleChange={handleFormChange} />;
      case 2: return <Step2Architecture formData={formData} handleChange={handleFormChange} />;
      case 3: return <Step3Humanization formData={formData} handleChange={handleFormChange} />;
      case 4: return <Step4Visuals formData={formData} handleChange={handleFormChange} />;
      case 5:
      case 6: // Fallthrough to show review/results
        if (isLoading) {
          return (
            <div className="flex flex-col items-center justify-center text-center p-8 h-64">
              <Spinner />
              <p className="mt-4 text-sky-300 animate-pulse-fast">Generating your masterpiece... this may take a moment.</p>
              <p className="text-sm text-slate-400 mt-2">The AI is fact-checking with Google Search and creating a unique image.</p>
            </div>
          );
        }
        if (generatedContent) {
          return <Step5Review content={generatedContent} onReset={handleReset} />;
        }
        // This is the pre-generation review on step 5
        return (
          <div className="text-center p-8">
            <h2 className="text-2xl font-bold text-sky-400 mb-4">Ready to Generate?</h2>
            <p className="text-slate-300 mb-6">You've configured your blog post. Click the button below to start the AI generation process.</p>
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">
            AI Blog Post Generator
          </h1>
          <p className="text-slate-400 mt-2">Craft human-like blog content with the power of Gemini AI</p>
        </header>
        
        {currentStep <= 5 && <StepIndicator currentStep={currentStep} />}

        <main className="bg-slate-800/50 rounded-lg shadow-2xl backdrop-blur-sm border border-slate-700 min-h-[300px]">
          {error && <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-t-lg">{error}</div>}
          {renderStep()}
        </main>
        
        {currentStep <= 5 && (
            <div className="flex justify-between mt-6">
                <Button onClick={handlePrevStep} disabled={currentStep === 1 || isLoading}>
                    Previous
                </Button>
                {currentStep < 5 ? (
                    <Button onClick={handleNextStep} disabled={isLoading}>
                        Next
                    </Button>
                ) : (
                    <Button onClick={handleSubmit} disabled={isLoading} variant="primary">
                        {isLoading ? 'Generating...' : '✨ Generate Content'}
                    </Button>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default App;
