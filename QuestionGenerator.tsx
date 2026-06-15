import { motion } from 'framer-motion';
import { BookOpen, PenTool, GitCompare, Sparkles, Database, Trophy, BarChart3, Gamepad2 } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const menuItems = [
  { id: 'objective', icon: BookOpen, title: 'الاختبارات الموضوعية', color: 'bg-emerald-500', desc: 'الصواب والخطأ، الاختيار من متعدد، المزاوجة' },
  { id: 'essay', icon: PenTool, title: 'الاختبارات المقالية', color: 'bg-violet-500', desc: 'المقالية القصيرة والممتدة' },
  { id: 'comparison', icon: GitCompare, title: 'المقارنة التفاعلية', color: 'bg-amber-500', desc: 'مقارنة شاملة بين الأنواع' },
  { id: 'generator', icon: Sparkles, title: 'مولد الأسئلة الذكي', color: 'bg-rose-500', desc: 'إنشاء أسئلة تلقائياً' },
  { id: 'bank', icon: Database, title: 'بنك الأسئلة', color: 'bg-cyan-500', desc: 'تصفح وتخزين الأسئلة' },
  { id: 'quiz', icon: Trophy, title: 'اختبر نفسك', color: 'bg-blue-500', desc: 'اختبارات تفاعلية' },
  { id: 'analyzer', icon: BarChart3, title: 'تحليل الاختبار', color: 'bg-orange-500', desc: 'إحصائيات وتحليلات' },
  { id: 'game', icon: Gamepad2, title: 'الألعاب التعليمية', color: 'bg-pink-500', desc: 'تعلم بالمرح' },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 bg-emerald-600 text-white px-6 py-3 rounded-full mb-6 shadow-lg">
            <BookOpen className="w-6 h-6" />
            <span className="text-lg font-bold">بنك الاختبارات التربوية الذكي</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            مرحباً بك في منصة التعلم التفاعلي
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            اكتشف عالم الاختبارات التربوية، تعلم أنواعها، وأبني اختباراتك بذكاء
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              onClick={() => onNavigate(item.id)}
              className="cursor-pointer"
            >
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-slate-100">
                <div className={`${item.color} p-6 flex justify-center`}>
                  <item.icon className="w-12 h-12 text-white" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white rounded-2xl shadow-lg p-8 border border-slate-100"
        >
          <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">إحصائيات المنصة</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600">500+</div>
              <div className="text-slate-500 mt-1">سؤال في البنك</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-violet-600">8</div>
              <div className="text-slate-500 mt-1">أنواع اختبارات</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-amber-600">1000+</div>
              <div className="text-slate-500 mt-1">مستخدم نشط</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-rose-600">50+</div>
              <div className="text-slate-500 mt-1">اختبار منجز</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}