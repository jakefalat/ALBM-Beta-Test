import { useState } from 'react';
import { Progress } from '@radix-ui/react-progress';
import { motion } from 'motion/react';
import { ChevronLeft, Send } from 'lucide-react';

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    easeOfUnderstanding: 5,
    visualAppeal: 5,
    expectedFeature: '',
    onboardingEase: 5,
    onboardingConfusion: '',
    navigationEase: 5,
    confusingInterface: '',
    bugsEncountered: '',
    discoveryUsefulness: 5,
    mostFrustrating: '',
    mostLiked: '',
    likelyToContinue: 5,
    firstImprovement: ''
  });

  const sections = [
    'First impressions',
    'Onboarding',
    'Usability',
    'Product value',
    'Final feedback'
  ];

  const totalQuestions = 13;
  const answeredCount = Object.values(formData).filter(v => v !== '').length;
  const progress = (answeredCount / totalQuestions) * 100;

  const handleRatingChange = (field: string, value: number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTextChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full bg-[#00ff88]/20 border-2 border-[#00ff88] flex items-center justify-center mx-auto mb-6">
            <Send className="w-7 h-7 text-[#00ff88]" />
          </div>
          <h1 className="text-3xl mb-3 text-white" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
            Thanks for your feedback
          </h1>
          <p className="text-gray-400 mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            Your insights help us make ALBM better for everyone. We'll use this to shape what's next.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setCurrentSection(0);
            }}
            className="text-[#00ff88] hover:text-[#00ff88]/80 transition-colors"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Submit another response
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl mb-1" style={{ fontFamily: "'Archivo Black', sans-serif" }}>
                ALBM
              </h1>
              <p className="text-sm text-gray-400">Help us improve ALBM</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 mb-1">Progress</div>
              <div className="text-sm text-[#00ff88]">
                {Math.round(progress)}%
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <Progress value={progress} className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00ff88] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </Progress>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 py-8 pb-32">
        {/* Section 1: First impressions */}
        <Section title="First impressions">
          <RatingQuestion
            label="On a scale of 1–10, how easy was ALBM to understand the first time you used it?"
            leftLabel="Not at all"
            rightLabel="Extremely"
            value={formData.easeOfUnderstanding}
            onChange={(v) => handleRatingChange('easeOfUnderstanding', v)}
          />

          <RatingQuestion
            label="On a scale of 1–10, how visually appealing did ALBM feel?"
            leftLabel="Not at all"
            rightLabel="Extremely"
            value={formData.visualAppeal}
            onChange={(v) => handleRatingChange('visualAppeal', v)}
          />

          <TextQuestion
            label="What feature did you expect to see but couldn't find?"
            value={formData.expectedFeature}
            onChange={(v) => handleTextChange('expectedFeature', v)}
            placeholder="Tell us what was missing..."
          />
        </Section>

        {/* Section 2: Onboarding */}
        <Section title="Onboarding">
          <RatingQuestion
            label="How easy was the onboarding process?"
            leftLabel="Very difficult"
            rightLabel="Very easy"
            value={formData.onboardingEase}
            onChange={(v) => handleRatingChange('onboardingEase', v)}
          />

          <TextQuestion
            label="If anything during onboarding felt confusing or unclear, what was it?"
            value={formData.onboardingConfusion}
            onChange={(v) => handleTextChange('onboardingConfusion', v)}
            placeholder="Share what confused you..."
            multiline
          />
        </Section>

        {/* Section 3: Usability */}
        <Section title="Usability">
          <RatingQuestion
            label="On a scale of 1–10, how easy was it to navigate around the app?"
            leftLabel="Very difficult"
            rightLabel="Very easy"
            value={formData.navigationEase}
            onChange={(v) => handleRatingChange('navigationEase', v)}
          />

          <TextQuestion
            label="Was anything in the interface confusing or hard to use?"
            value={formData.confusingInterface}
            onChange={(v) => handleTextChange('confusingInterface', v)}
            placeholder="Describe what didn't work well..."
            multiline
          />

          <TextQuestion
            label="Did you run into any bugs, glitches, or broken flows? If yes, what happened and what were you trying to do?"
            value={formData.bugsEncountered}
            onChange={(v) => handleTextChange('bugsEncountered', v)}
            placeholder="Tell us about any issues..."
            multiline
          />
        </Section>

        {/* Section 4: Product value */}
        <Section title="Product value">
          <RatingQuestion
            label="On a scale of 1–10, how useful did you find the music discovery experience?"
            leftLabel="Not at all"
            rightLabel="Extremely"
            value={formData.discoveryUsefulness}
            onChange={(v) => handleRatingChange('discoveryUsefulness', v)}
          />

          <TextQuestion
            label="What is one thing that frustrated you most while using ALBM?"
            value={formData.mostFrustrating}
            onChange={(v) => handleTextChange('mostFrustrating', v)}
            placeholder="Share your biggest frustration..."
            multiline
          />

          <TextQuestion
            label="What is one thing you liked most about ALBM?"
            value={formData.mostLiked}
            onChange={(v) => handleTextChange('mostLiked', v)}
            placeholder="Tell us what stood out..."
            multiline
          />
        </Section>

        {/* Section 5: Final feedback */}
        <Section title="Final feedback">
          <RatingQuestion
            label="On a scale of 1–10, how likely are you to keep using ALBM?"
            leftLabel="Very unlikely"
            rightLabel="Very likely"
            value={formData.likelyToContinue}
            onChange={(v) => handleRatingChange('likelyToContinue', v)}
          />

          <TextQuestion
            label="What is the first thing you would improve if you were building ALBM?"
            value={formData.firstImprovement}
            onChange={(v) => handleTextChange('firstImprovement', v)}
            placeholder="Your top improvement idea..."
            multiline
          />
        </Section>
      </div>

      {/* Fixed Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent pt-8 pb-6">
        <div className="max-w-2xl mx-auto px-4">
          <button
            onClick={handleSubmit}
            className="w-full bg-[#00ff88] text-black py-4 rounded-2xl transition-all hover:bg-[#00ff88]/90 active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-[#00ff88]/20"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
          >
            Submit Feedback
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <h2
        className="text-xl mb-6 text-[#00ff88]"
        style={{ fontFamily: "'Archivo Black', sans-serif" }}
      >
        {title}
      </h2>
      <div className="space-y-8">
        {children}
      </div>
    </div>
  );
}

function RatingQuestion({
  label,
  leftLabel,
  rightLabel,
  value,
  onChange
}: {
  label: string;
  leftLabel: string;
  rightLabel: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
      <label className="block text-white/90 mb-4">
        {label}
      </label>

      <div className="space-y-3">
        {/* Scale buttons */}
        <div className="grid grid-cols-10 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
            <button
              key={num}
              onClick={() => onChange(num)}
              className={`
                aspect-square rounded-xl transition-all
                ${value === num
                  ? 'bg-[#00ff88] text-black scale-105 shadow-lg shadow-[#00ff88]/30'
                  : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80'
                }
              `}
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Labels */}
        <div className="flex justify-between text-xs text-gray-500 px-1">
          <span>{leftLabel}</span>
          <span>{rightLabel}</span>
        </div>
      </div>
    </div>
  );
}

function TextQuestion({
  label,
  value,
  onChange,
  placeholder,
  multiline = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
      <label className="block text-white/90 mb-3">
        {label}
      </label>

      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#00ff88]/50 focus:border-[#00ff88]/50 resize-none transition-all"
          style={{ fontFamily: "'Inter', sans-serif" }}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#00ff88]/50 focus:border-[#00ff88]/50 transition-all"
          style={{ fontFamily: "'Inter', sans-serif" }}
        />
      )}
    </div>
  );
}
