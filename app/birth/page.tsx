'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Stepper from '@/components/ui/Stepper';

const steps = [
  { id: 1, label: '上传' },
  { id: 2, label: '困扰' },
  { id: 3, label: '生辰' },
  { id: 4, label: '结果' },
];

type TabType = 'datetime' | 'bazi';

export default function BirthPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('datetime');
  const [hasData, setHasData] = useState(false);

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
            返回困扰选择
          </Link>
          <h1 className="font-serif text-2xl text-text-primary">生辰八字</h1>
          <p className="text-text-secondary mt-2">
            填写生辰可让观象师结合您的命理五行，给出更精准的风水建议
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
            公历日期
          </button>
          <button
            onClick={() => setActiveTab('bazi')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'bazi'
                ? 'bg-accent-gold text-bg-primary'
                : 'bg-bg-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            八字直填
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
                    年份 *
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
                    月份 *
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
                    日期 *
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
                  出生时辰（可选）
                </label>
                <select
                  value={hour}
                  onChange={(e) => setHour(e.target.value)}
                  className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary focus:border-accent-gold focus:outline-none"
                >
                  <option value="">不确定</option>
                  <option value="0">子时 (23:00-01:00)</option>
                  <option value="2">丑时 (01:00-03:00)</option>
                  <option value="4">寅时 (03:00-05:00)</option>
                  <option value="6">卯时 (05:00-07:00)</option>
                  <option value="8">辰时 (07:00-09:00)</option>
                  <option value="10">巳时 (09:00-11:00)</option>
                  <option value="12">午时 (11:00-13:00)</option>
                  <option value="14">未时 (13:00-15:00)</option>
                  <option value="16">申时 (15:00-17:00)</option>
                  <option value="18">酉时 (17:00-19:00)</option>
                  <option value="20">戌时 (19:00-21:00)</option>
                  <option value="22">亥时 (21:00-23:00)</option>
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
                    年柱 *
                  </label>
                  <input
                    type="text"
                    placeholder="如：甲子"
                    value={yearGanzhi}
                    onChange={(e) => setYearGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    月柱 *
                  </label>
                  <input
                    type="text"
                    placeholder="如：丙寅"
                    value={monthGanzhi}
                    onChange={(e) => setMonthGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    日柱 *
                  </label>
                  <input
                    type="text"
                    placeholder="如：戊辰"
                    value={dayGanzhi}
                    onChange={(e) => setDayGanzhi(e.target.value)}
                    className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-lg text-text-primary placeholder:text-text-secondary/50 focus:border-accent-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-secondary mb-1">
                    时柱（可选）
                  </label>
                  <input
                    type="text"
                    placeholder="如：甲午"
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
          生辰信息仅用于本次五行分析，不会存储在服务器，阅后即焚。
        </p>

        {/* Buttons */}
        <div className="mt-8 space-y-3">
          <Button
            variant="primary"
            fullWidth
            onClick={handleNext}
            disabled={!isFormValid}
          >
            开始归盘分析
          </Button>
          <Button variant="ghost" fullWidth onClick={handleSkip}>
            跳过此步骤
          </Button>
        </div>
      </div>
    </div>
  );
}
