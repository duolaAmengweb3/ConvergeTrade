'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Stepper from '@/components/ui/Stepper';
import { useTranslation } from '@/lib/i18n/context';

type TabType = 'datetime' | 'bazi';

export default function BirthPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('datetime');
  const [hasData, setHasData] = useState(false);
  const t = useTranslation();

  const steps = t.birth.steps.map((label, i) => ({ id: i + 1, label }));

  // Datetime form
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [hour, setHour] = useState('');

  // Bazi form
  const [yearGanzhi, setYearGanzhi] = useState('');
  const [monthGanzhi, setMonthGanzhi] = useState('');
  const [dayGanzhi, setDayGanzhi] = useState('');
  const [hourGanzhi, setHourGanzhi] = useState('');

  useEffect(() => {
    // Check if previous data exists
    const concern = sessionStorage.getItem('converge-concern');
    if (!concern) {
      router.push('/concern');
      return;
    }
    setHasData(true);
  }, [router]);

  const handleSkip = () => {
    sessionStorage.removeItem('converge-birth');
    router.push('/generating');
  };

  const handleNext = () => {
    if (activeTab === 'datetime') {
      if (year && month && day) {
        const birthInfo = {
          type: 'datetime',
          data: {
            year: parseInt(year),
            month: parseInt(month),
            day: parseInt(day),
            hour: hour ? parseInt(hour) : null,
          },
        };
        sessionStorage.setItem('converge-birth', JSON.stringify(birthInfo));
      }
    } else {
      if (yearGanzhi && monthGanzhi && dayGanzhi) {
        const birthInfo = {
          type: 'bazi',
          data: {
            year: yearGanzhi,
            month: monthGanzhi,
            day: dayGanzhi,
            hour: hourGanzhi || null,
          },
        };
        sessionStorage.setItem('converge-birth', JSON.stringify(birthInfo));
      }
    }
    router.push('/generating');
  };

  if (!hasData) {
    return null;
  }

  const isDatetimeValid = year && month && day;
  const isBaziValid = yearGanzhi && monthGanzhi && dayGanzhi;
  const isFormValid = activeTab === 'datetime' ? isDatetimeValid : isBaziValid;

  const hourOptions = [
    { value: '0', label: t.birth.hours.zi },
    { value: '2', label: t.birth.hours.chou },
    { value: '4', label: t.birth.hours.yin },
    { value: '6', label: t.birth.hours.mao },
    { value: '8', label: t.birth.hours.chen },
    { value: '10', label: t.birth.hours.si },
    { value: '12', label: t.birth.hours.wu },
    { value: '14', label: t.birth.hours.wei },
    { value: '16', label: t.birth.hours.shen },
    { value: '18', label: t.birth.hours.you },
    { value: '20', label: t.birth.hours.xu },
    { value: '22', label: t.birth.hours.hai },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/concern"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-4"
          >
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
                d="M15 19l-7-7 7-7"
              />
            </svg>
            {t.birth.backConcern}
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">{t.birth.title}</h1>
          <p className="text-text-secondary mt-2">
            {t.birth.subtitle}
          </p>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={2} className="mb-8" />

        {/* Tab switcher */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('datetime')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'datetime'
                ? 'bg-accent-gold text-bg-primary'
                : 'bg-bg-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.birth.tabDatetime}
          </button>
          <button
            onClick={() => setActiveTab('bazi')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'bazi'
                ? 'bg-accent-gold text-bg-primary'
                : 'bg-bg-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.birth.tabBazi}
          </button>
        </div>

        {/* Forms */}
        <Card variant="default" padding="lg">
          {activeTab === 'datetime' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.year} {t.birth.required}
                  </label>
                  <input
                    type="number"
                    placeholder="1990"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.month} {t.birth.required}
                  </label>
                  <input
                    type="number"
                    placeholder="1"
                    min="1"
                    max="12"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.day} {t.birth.required}
                  </label>
                  <input
                    type="number"
                    placeholder="15"
                    min="1"
                    max="31"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">
                  {t.birth.hour}
                </label>
                <select
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary focus:border-accent-gold focus:outline-none"
                >
                  <option value="">{t.birth.hourUnknown}</option>
                  {hourOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.yearPillar} {t.birth.required}
                  </label>
                  <input
                    type="text"
                    placeholder="甲子"
                    value={yearGanzhi}
                    onChange={(e) => setYearGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.monthPillar} {t.birth.required}
                  </label>
                  <input
                    type="text"
                    placeholder="丙寅"
                    value={monthGanzhi}
                    onChange={(e) => setMonthGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.dayPillar} {t.birth.required}
                  </label>
                  <input
                    type="text"
                    placeholder="戊辰"
                    value={dayGanzhi}
                    onChange={(e) => setDayGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth.hourPillar}
                  </label>
                  <input
                    type="text"
                    placeholder="甲午"
                    value={hourGanzhi}
                    onChange={(e) => setHourGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </Card>

        {/* Privacy notice */}
        <p className="mt-4 text-xs text-text-secondary/70 flex items-start gap-2">
          <svg
            className="w-4 h-4 flex-shrink-0 mt-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          {t.birth.privacyNote}
        </p>

        {/* Buttons */}
        <div className="mt-8 space-y-3">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!isFormValid}
          >
            {t.birth.btnStart}
          </Button>
          <Button variant="ghost" fullWidth onClick={handleSkip}>
            {t.birth.btnSkip}
          </Button>
        </div>
      </div>
    </div>
  );
}
