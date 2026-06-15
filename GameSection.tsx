import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Plus, Trash } from 'lucide-react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface QuestionGeneratorProps {
  onBack: () => void;
}

interface GeneratedQuestion {
  id: number;
  text: string;
  type: string;
  options?: string[];
  correctAnswer: string;
}

export default function QuestionGenerator({ onBack }: QuestionGeneratorProps) {
  const [subject, setSubject] = useState('');
  const [grade, setGrade] = useState('');
  const [questionCount, setQuestionCount] = useState('5');
  const [questionType, setQuestionType] = useState('');
  const [generatedQuestions, setGeneratedQuestions] = useState<GeneratedQuestion[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const subjects = ['الرياضيات', 'اللغة العربية', 'العلوم', 'الدراسات الإسلامية', 'التاريخ', 'الجغرافيا'];
  const grades = ['الصف الرابع', 'الصف الخامس', 'الصف السادس', 'الصف السابع', 'الصف الثامن', 'الصف التاسع'];
  const questionTypes = ['اختيار من متعدد', 'صواب وخطأ', 'تكميل', 'مقالي قصير'];

  const generateQuestions = () => {
    if (!subject || !grade || !questionType) return;

    setIsGenerating(true);

    // Simulate question generation
    setTimeout(() => {
      const count = parseInt(questionCount);
      const questions: GeneratedQuestion[] = [];

      for (let i = 0; i < count; i++) {
        if (questionType === 'اختيار من متعدد') {
          questions.push({
            id: i + 1,
            text: `سؤال ${i + 1} في ${subject} للصف ${grade} - اختر الإجابة الصحيحة:`,
            type: 'اختيار من متعدد',
            options: ['الخيار أ', 'الخيار ب', 'الخيار ج', 'الخيار د'],
            correctAnswer: 'الخيار أ'
          });
        } else if (questionType === 'صواب وخطأ') {
          questions.push({
            id: i + 1,
            text: `عبارة ${i + 1} في ${subject}: (صواب / خطأ)`,
            type: 'صواب وخطأ',
            correctAnswer: 'صواب'
          });
        } else if (questionType === 'تكميل') {
          questions.push({
            id: i + 1,
            text: `أكمل الفراغ ${i + 1}: ________ في ${subject}`,
            type: 'تكميل',
            correctAnswer: 'الإجابة النموذجية'
          });
        } else {
          questions.push({
            id: i + 1,
            text: `سؤال مقالي ${i + 1} في ${subject}: اشرح بالتفصيل...`,
            type: 'مقالي قصير',
            correctAnswer: 'نموذج الإجابة المتوقع'
          });
        }
      }

      setGeneratedQuestions(questions);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-rose-50 py-8 px-4">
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
          <div className="bg-rose-600 p-3 rounded-xl">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">مولد الأسئلة الذكي</h1>
            <p className="text-slate-500">أنشئ اختبارك بذكاء</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Settings Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-6">إعدادات الاختبار</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">المادة الدراسية</label>
                <Select value={subject} onValueChange={setSubject}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="اختر المادة" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map(s => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">الصف الدراسي</label>
                <Select value={grade} onValueChange={setGrade}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="اختر الصف" />
                  </SelectTrigger>
                  <SelectContent>
                    {grades.map(g => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">نوع الأسئلة</label>
                <Select value={questionType} onValueChange={setQuestionType}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="اختر النوع" />
                  </SelectTrigger>
                  <SelectContent>
                    {questionTypes.map(t => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">عدد الأسئلة</label>
                <Select value={questionCount} onValueChange={setQuestionCount}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="اختر العدد" />
                  </SelectTrigger>
                  <SelectContent>
                    {[3, 5, 10, 15, 20].map(n => (
                      <SelectItem key={n} value={n.toString()}>{n} أسئلة</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={generateQuestions}
                disabled={!subject || !grade || !questionType || isGenerating}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white py-3"
              >
                {isGenerating ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    جاري التوليد...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    توليد الأسئلة
                  </span>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Generated Questions */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-slate-800 mb-6">الأسئلة المولدة</h2>

            {generatedQuestions.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>قم بإدخال الإعدادات وتوليد الأسئلة</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {generatedQuestions.map((q, index) => (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-50 rounded-xl p-4 border border-slate-200"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs bg-rose-100 text-rose-700 px-2 py-1 rounded-full">
                        {q.type}
                      </span>
                      <span className="text-sm font-bold text-slate-600">س{q.id}</span>
                    </div>
                    <p className="text-slate-700 mb-3">{q.text}</p>
                    {q.options && (
                      <div className="flex flex-wrap gap-2 mb-2">
                        {q.options.map((opt, i) => (
                          <span key={i} className="bg-white px-3 py-1 rounded-lg text-sm text-slate-600 border">
                            {opt}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-lg text-sm inline-block">
                      الإجابة: {q.correctAnswer}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}