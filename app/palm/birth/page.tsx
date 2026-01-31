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

export default function PalmBirthPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('datetime');
  const [hasData, setHasData] = useState(false);
  const t = useTranslation();

  const steps = [
    { id: 1, label: t.palm?.upload?.steps?.[0] || '上传手相' },
    { id: 2, label: t.palm?.upload?.steps?.[1] || '生辰信息' },
    { id: 3, label: t.palm?.upload?.steps?.[2] || '相术解读' },
  ];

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
    const image = sessionStorage.getItem('palm-image');
    if (!image) {
      router.push('/palm/upload');
      return;
    }
    setHasData(true);
  }, [router]);

  const handleNext = () => {
    let birthInfo = null;

    if (activeTab === 'datetime') {
      if (year && month && day) {
        birthInfo = {
          type: 'datetime',
          datetime: {
            year: parseInt(year),
            month: parseInt(month),
            day: parseInt(day),
            hour: hour ? parseInt(hour) : undefined,
          },
        };
      }
    } else {
      if (yearGanzhi && dayGanzhi) {
        birthInfo = {
          type: 'bazi',
          bazi: {
            year: yearGanzhi,
            month: monthGanzhi || '',
            day: dayGanzhi,
            hour: hourGanzhi || '',
          },
        };
      }
    }

    if (birthInfo) {
      sessionStorage.setItem('palm-birth', JSON.stringify(birthInfo));
    }
    router.push('/palm/generating');
  };

  const handleSkip = () => {
    sessionStorage.removeItem('palm-birth');
    router.push('/palm/generating');
  };

  if (!hasData) {
    return null;
  }

  const isDatetimeValid = year && month && day;
  const isBaziValid = yearGanzhi && dayGanzhi;
  const isFormValid = activeTab === 'datetime' ? isDatetimeValid : isBaziValid;

  const hourOptions = [
    { value: '0', label: t.birth?.hours?.zi || '子时 (23:00-01:00)' },
    { value: '2', label: t.birth?.hours?.chou || '丑时 (01:00-03:00)' },
    { value: '4', label: t.birth?.hours?.yin || '寅时 (03:00-05:00)' },
    { value: '6', label: t.birth?.hours?.mao || '卯时 (05:00-07:00)' },
    { value: '8', label: t.birth?.hours?.chen || '辰时 (07:00-09:00)' },
    { value: '10', label: t.birth?.hours?.si || '巳时 (09:00-11:00)' },
    { value: '12', label: t.birth?.hours?.wu || '午时 (11:00-13:00)' },
    { value: '14', label: t.birth?.hours?.wei || '未时 (13:00-15:00)' },
    { value: '16', label: t.birth?.hours?.shen || '申时 (15:00-17:00)' },
    { value: '18', label: t.birth?.hours?.you || '酉时 (17:00-19:00)' },
    { value: '20', label: t.birth?.hours?.xu || '戌时 (19:00-21:00)' },
    { value: '22', label: t.birth?.hours?.hai || '亥时 (21:00-23:00)' },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/palm/upload"
            className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors mb-4"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t.common?.back || '返回上传'}
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">
            {t.palm?.birth?.title || '生辰八字（可选）'}
          </h1>
          <p className="text-text-secondary mt-2">
            {t.palm?.birth?.subtitle || '提供生辰信息可结合八字交叉验证，提升分析准确度'}
          </p>
        </div>

        {/* Stepper */}
        <Stepper steps={steps} currentStep={1} className="mb-8" />

        {/* Optional Notice */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-accent-vermilion/10 border border-accent-vermilion/30 rounded-lg p-3 mb-6"
        >
          <p className="text-sm text-accent-vermilion flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t.palm?.birth?.optional || '此步骤为可选，跳过仍可进行手相分析'}
          </p>
        </motion.div>

        {/* Tab switcher */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('datetime')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'datetime'
                ? 'bg-accent-vermilion text-white'
                : 'bg-bg-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.birth?.tabDatetime || '公历日期'}
          </button>
          <button
            onClick={() => setActiveTab('bazi')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'bazi'
                ? 'bg-accent-vermilion text-white'
                : 'bg-bg-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            {t.birth?.tabBazi || '八字直填'}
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
                    {t.birth?.year || '年份'}
                  </label>
                  <input
                    type="number"
                    placeholder="1990"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth?.month || '月份'}
                  </label>
                  <input
                    type="number"
                    placeholder="1"
                    min="1"
                    max="12"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth?.day || '日期'}
                  </label>
                  <input
                    type="number"
                    placeholder="15"
                    min="1"
                    max="31"
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">
                  {t.birth?.hour || '出生时辰（可选）'}
                </label>
                <select
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary focus:border-accent-vermilion focus:outline-none"
                >
                  <option value="">{t.birth?.hourUnknown || '不确定'}</option>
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
                    {t.birth?.yearPillar || '年柱'}
                  </label>
                  <input
                    type="text"
                    placeholder="甲子"
                    value={yearGanzhi}
                    onChange={(e) => setYearGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth?.monthPillar || '月柱'}
                  </label>
                  <input
                    type="text"
                    placeholder="丙寅"
                    value={monthGanzhi}
                    onChange={(e) => setMonthGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth?.dayPillar || '日柱'}
                  </label>
                  <input
                    type="text"
                    placeholder="戊辰"
                    value={dayGanzhi}
                    onChange={(e) => setDayGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    {t.birth?.hourPillar || '时柱'}
                  </label>
                  <input
                    type="text"
                    placeholder="甲午"
                    value={hourGanzhi}
                    onChange={(e) => setHourGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-vermilion focus:outline-none"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </Card>

        {/* Privacy notice */}
        <p className="mt-4 text-xs text-text-secondary/70 flex items-start gap-2">
          <svg className="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          {t.birth?.privacyNote || '生辰信息仅用于本次分析，不会存储在服务器，阅后即焚。'}
        </p>

        {/* Buttons */}
        <div className="mt-8 space-y-3">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!isFormValid}
            className="!bg-accent-vermilion hover:!bg-accent-vermilion/90"
          >
            {t.palm?.birth?.btnAnalyze || '开始相术解读'}
          </Button>
          <Button
            variant="ghost"
            fullWidth
            onClick={handleSkip}
          >
            {t.palm?.birth?.btnSkip || '跳过此步，直接分析'}
          </Button>
        </div>
      </div>
    </div>
  );
}
