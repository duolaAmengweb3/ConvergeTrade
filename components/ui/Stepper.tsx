'use client';

import { motion } from 'framer-motion';

interface Step {
  id: number;
  label: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export default function Stepper({ steps, currentStep, className = '' }: StepperProps) {
  return (
    <div className={`flex items-center justify-center w-full ${className}`}>
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          {/* Step indicator */}
          <div className="flex flex-col items-center relative z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`
                w-10 h-10 flex items-center justify-center text-sm font-serif transform rotate-45
                transition-all duration-500 border
                ${index < currentStep
                  ? 'bg-accent-gold border-accent-gold text-bg-primary shadow-[0_0_15px_rgba(201,169,98,0.4)]'
                  : index === currentStep
                    ? 'bg-bg-primary border-accent-gold text-accent-gold shadow-[0_0_15px_rgba(201,169,98,0.2)]'
                    : 'bg-bg-secondary border-border text-text-secondary/50'
                }
              `}
            >
              <div className="-rotate-45">
                {index < currentStep ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  step.id
                )}
              </div>
            </motion.div>
            <span
              className={`mt-4 text-xs font-serif tracking-widest uppercase transition-colors duration-300 ${index <= currentStep ? 'text-text-primary' : 'text-text-secondary/50'
                }`}
            >
              {step.label}
            </span>
          </div>

          {/* Connector line */}
          {index < steps.length - 1 && (
            <div className="w-12 md:w-20 h-px mx-2 relative bg-border/30">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: index < currentStep ? 1 : 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-accent-gold/50 origin-left shadow-[0_0_10px_rgba(201,169,98,0.3)]"
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
