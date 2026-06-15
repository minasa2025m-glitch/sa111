import { motion } from 'framer-motion';
import { ArrowRight, GitCompare, Check, X } from 'lucide-react';
import { comparisonData } from '../utils/data';

interface ComparisonSectionProps {
  onBack: () => void;
}

export default function ComparisonSection({ onBack }: ComparisonSectionProps) {
  return (
    <div className="min-h-screen bg-amber-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <button 
            onClick={onBack}
            className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
          >
            <ArrowRight className="w-6 h-6 text-slate-600" />
          </button>
          <div className="bg-amber-600 p-3 rounded-xl">
            <GitCompare className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">المقارنة التفاعلية</h1>
            <p className="text-slate-500">مقارنة شاملة بين الاختبارات الموضوعية والمقالية</p>
          </div>
        </motion.div>

        {/* Comparison Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg overflow-hidden"
        >
          {/* Table Header */}
          <div className="grid grid-cols-3 bg-slate-800 text-white">
            <div className="p-5 text-center font-bold text-lg border-l border-slate-700">
              معيار المقارنة
            </div>
            <div className="p-5 text-center font-bold text-lg border-l border-slate-700 bg-emerald-600">
              الاختبارات الموضوعية
            </div>
            <div className="p-5 text-center font-bold text-lg bg-violet-600">
              الاختبارات المقالية
            </div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-slate-200">
            {comparisonData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="grid grid-cols-3 hover:bg-slate-50 transition-colors"
              >
                <div className="p-4 font-medium text-slate-700 border-l border-slate-200">
                  {item.criterion}
                </div>
                <div className="p-4 text-center border-l border-slate-200">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    item.objective.includes('عالية') || item.objective.includes('سريعة') || item.objective.includes('كبيرة') || item.objective.includes('ممتازة')
                      ? 'bg-emerald-100 text-emerald-800'
                      : item.objective.includes('منخفض') || item.objective.includes('بطيء') || item.objective.includes('محدود') || item.objective.includes('ضعيفة')
                      ? 'bg-red-100 text-red-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {item.objective}
                  </span>
                </div>
                <div className="p-4 text-center">
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    item.essay.includes('عالية') || item.essay.includes('سريعة') || item.essay.includes('كبيرة') || item.essay.includes('ممتازة')
                      ? 'bg-emerald-100 text-emerald-800'
                      : item.essay.includes('منخفض') || item.essay.includes('بطيء') || item.essay.includes('محدود') || item.essay.includes('ضعيفة')
                      ? 'bg-red-100 text-red-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {item.essay}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl p-6 shadow-md border-t-4 border-emerald-500"
          >
            <h3 className="text-xl font-bold text-emerald-700 mb-4 flex items-center gap-2">
              <Check className="w-5 h-5" />
              متى تختار الموضوعية؟
            </h3>
            <ul className="space-y-2 text-slate-600">
              <li>• عند الحاجة لتغطية محتوى واسع</li>
              <li>• في الاختبارات الرسمية والمقننة</li>
              <li>• عند وجود عدد كبير من الطلاب</li>
              <li>• لقياس المعرفة والفهم الأساسي</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-xl p-6 shadow-md border-t-4 border-violet-500"
          >
            <h3 className="text-xl font-bold text-violet-700 mb-4 flex items-center gap-2">
              <Check className="w-5 h-5" />
              متى تختار المقالية؟
            </h3>
            <ul className="space-y-2 text-slate-600">
              <li>• لقياس التفكير الناقد والإبداعي</li>
              <li>• في المواد الإنسانية والأدبية</li>
              <li>• لتقييم القدرة على التعبير</li>
              <li>• في المراحل الدراسية العليا</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}