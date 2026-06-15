import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle, XCircle, Lightbulb, BookOpen } from 'lucide-react';
import { objectiveTestTypes } from '../utils/data';
import { QuestionType } from '../types';

interface ObjectiveTestsProps {
  onBack: () => void;
}

export default function ObjectiveTests({ onBack }: ObjectiveTestsProps) {
  const [selectedType, setSelectedType] = useState<QuestionType | null>(null);
  const [activeTab, setActiveTab] = useState<'definition' | 'advantages' | 'disadvantages' | 'usage' | 'examples'>('definition');

  return (
    <div className="min-h-screen bg-emerald-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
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
          <div className="bg-emerald-600 p-3 rounded-xl">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">الاختبارات الموضوعية</h1>
            <p className="text-slate-500">تعرف على أنواعها ومميزاتها</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Types List */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-slate-700 mb-4">أنواع الاختبارات</h2>
            <div className="space-y-3">
              {objectiveTestTypes.map((type, index) => (
                <motion.button
                  key={type.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedType(type)}
                  className={`w-full p-4 rounded-xl text-right transition-all ${
                    selectedType?.id === type.id 
                      ? 'bg-emerald-600 text-white shadow-lg' 
                      : 'bg-white hover:bg-emerald-100 text-slate-700'
                  }`}
                >
                  <div className="font-bold">{type.name}</div>
                  <div className={`text-sm ${selectedType?.id === type.id ? 'text-emerald-100' : 'text-slate-400'}`}>
                    {type.nameEn}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Details Panel */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {selectedType ? (
                <motion.div
                  key={selectedType.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  {/* Type Header */}
                  <div className="bg-emerald-600 p-6 text-white">
                    <h3 className="text-2xl font-bold">{selectedType.name}</h3>
                    <p className="text-emerald-100">{selectedType.nameEn}</p>
                  </div>

                  {/* Tabs */}
                  <div className="flex flex-wrap border-b border-slate-200">
                    {[
                      { id: 'definition', label: 'التعريف' },
                      { id: 'advantages', label: 'المميزات' },
                      { id: 'disadvantages', label: 'العيوب' },
                      { id: 'usage', label: 'متى يستخدم' },
                      { id: 'examples', label: 'أمثلة' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as typeof activeTab)}
                        className={`px-4 py-3 font-medium transition-colors ${
                          activeTab === tab.id
                            ? 'text-emerald-600 border-b-2 border-emerald-600'
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  <div className="p-6">
                    <AnimatePresence mode="wait">
                      {activeTab === 'definition' && (
                        <motion.div
                          key="definition"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="bg-slate-50 p-4 rounded-xl"
                        >
                          <p className="text-lg text-slate-700 leading-relaxed">
                            {selectedType.definition}
                          </p>
                        </motion.div>
                      )}

                      {activeTab === 'advantages' && (
                        <motion.div
                          key="advantages"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-3"
                        >
                          {selectedType.advantages.map((adv, i) => (
                            <div key={i} className="flex items-start gap-3 bg-emerald-50 p-3 rounded-lg">
                              <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-700">{adv}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {activeTab === 'disadvantages' && (
                        <motion.div
                          key="disadvantages"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-3"
                        >
                          {selectedType.disadvantages.map((dis, i) => (
                            <div key={i} className="flex items-start gap-3 bg-red-50 p-3 rounded-lg">
                              <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-700">{dis}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {activeTab === 'usage' && (
                        <motion.div
                          key="usage"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-3"
                        >
                          {selectedType.whenToUse.map((use, i) => (
                            <div key={i} className="flex items-start gap-3 bg-amber-50 p-3 rounded-lg">
                              <Lightbulb className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                              <span className="text-slate-700">{use}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}

                      {activeTab === 'examples' && (
                        <motion.div
                          key="examples"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4"
                        >
                          {selectedType.examples.map((ex, i) => (
                            <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                              <p className="font-bold text-slate-800 mb-3">{ex.question}</p>
                              {ex.options && (
                                <div className="flex flex-wrap gap-2 mb-3">
                                  {ex.options.map((opt, j) => (
                                    <span key={j} className="bg-white px-3 py-1 rounded-lg text-sm text-slate-600 border border-slate-200">
                                      {opt}
                                    </span>
                                  ))}
                                </div>
                              )}
                              <div className="bg-emerald-100 text-emerald-800 px-3 py-2 rounded-lg inline-block text-sm font-medium">
                                الإجابة: {ex.correctAnswer}
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-2xl shadow-lg p-12 text-center"
                >
                  <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500 text-lg">اختر نوع الاختبار من القائمة للتعرف على تفاصيله</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}