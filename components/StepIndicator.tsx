
import React from 'react';
import { STEPS } from '../constants';
import CheckIcon from './icons/CheckIcon';

interface StepIndicatorProps {
  currentStep: number;
}

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  return (
    <nav aria-label="Progress" className="mb-8">
      <ol role="list" className="space-y-4 md:flex md:space-x-8 md:space-y-0">
        {STEPS.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;

          return (
            <li key={step} className="md:flex-1">
              <div
                className={`group flex flex-col border-l-4 py-2 pl-4 transition-colors md:border-l-0 md:border-t-4 md:pl-0 md:pt-4 md:pb-0 ${
                  isCompleted ? 'border-sky-600' : isCurrent ? 'border-sky-500' : 'border-slate-700'
                }`}
              >
                <span
                  className={`text-sm font-medium transition-colors ${
                    isCompleted ? 'text-sky-500' : isCurrent ? 'text-sky-400' : 'text-slate-500'
                  }`}
                >
                  Step {stepNumber}
                </span>
                <span className="text-sm font-medium text-slate-300">{step}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default StepIndicator;
