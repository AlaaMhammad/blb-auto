import { motion } from 'motion/react';
import { 
  Sparkles, 
  FileCheck, 
  Shield, 
  Zap, 
  Users, 
  Star, 
  Download, 
  ArrowLeft, 
  CheckCircle,
  TrendingUp,
  Database,
  Lock,
  ChevronLeft,
  Calendar,
  User,
  LogIn
} from 'lucide-react';
import logoImage from 'figma:asset/72dc92d9bef40049ccee93b673e5aadc6fa6caf8.png';

interface LandingPageProps {
  onGetStarted: () => void;
  onBlog: () => void;
  onContact: () => void;
  onLogin: () => void;
}

export function LandingPage({ onGetStarted, onBlog, onContact, onLogin }: LandingPageProps) {
  const features = [
    {
      icon: FileCheck,
      title: 'تنظيم الملفات الرقمية',
      description: 'نظام متطور لترتيب وتصنيف جميع ملفاتك الرقمية بكفاءة عالية'
    },
    {
      icon: Database,
      title: 'أرشفة آمنة',
      description: 'حفظ وأرشفة المستندات بطريقة احترافية مع إمكانية الوصول السريع'
    },
    {
      icon: Shield,
      title: 'أمان متقدم',
      description: 'حماية قصوى لبياناتك مع تشفير من الدرجة الأولى'
    },
    {
      icon: Zap,
      title: 'أداء سريع',
      description: 'معالجة فورية للبيانات مع واجهة مستخدم سلسة وسريعة'
    },
  ];

  const testimonials = [
    {
      name: 'أحمد المالك',
      position: 'مدير تقني - شركة التقنية الحديثة',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      rating: 5,
      text: 'BLB AUTO غيّر طريقة عملنا بالكامل! أصبح تنظيم ملفات الشركة أسهل بكثير. التطبيق سريع وآمن وسهل الاستخدام.'
    },
    {
      name: 'فاطمة العلي',
      position: 'مديرة العمليات - مكتب المحاماة الفيصل',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      rating: 5,
      text: 'أرشفة المستندات القانونية أصبحت منظمة تماماً. استطعنا توفير ساعات من العمل اليومي بفضل هذا التطبيق الرائع.'
    },
    {
      name: 'خالد السعيد',
      position: 'مؤسس - شركة التجارة الإلكترونية',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      rating: 5,
      text: 'إدارة قاعدة البيانات أصبحت احترافية جداً. الفريق متعاون والدعم الفني ممتاز. أنصح به بشدة!'
    },
  ];

  const stats = [
    { number: '5000+', label: 'مستخدم نشط' },
    { number: '50000+', label: 'ملف منظم' },
    { number: '99.9%', label: 'وقت تشغيل' },
    { number: '24/7', label: 'دعم فني' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8DC] via-[#FAEBD7] to-[#FFF8DC]" dir="rtl">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#C8941F]/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-white p-2 shadow-lg">
                <img src={logoImage} alt="BLB AUTO" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">
                  BLB AUTO
                </h1>
                <p className="text-xs text-gray-600">ترتيب ملفات رقمية</p>
              </div>
            </motion.div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-gray-700 hover:text-[#C8941F] transition-colors">
                الرئيسية
              </button>
              <button onClick={() => window.scrollTo({ top: document.getElementById('features')?.offsetTop, behavior: 'smooth' })} className="text-gray-700 hover:text-[#C8941F] transition-colors">
                المميزات
              </button>
              <button onClick={() => window.scrollTo({ top: document.getElementById('testimonials')?.offsetTop, behavior: 'smooth' })} className="text-gray-700 hover:text-[#C8941F] transition-colors">
                آراء العملاء
              </button>
              <button onClick={onBlog} className="text-gray-700 hover:text-[#C8941F] transition-colors">
                المدونة
              </button>
              <button onClick={onContact} className="text-gray-700 hover:text-[#C8941F] transition-colors">
                تواصل معنا
              </button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogin}
                className="px-6 py-3 bg-white text-[#C8941F] border-2 border-[#C8941F] rounded-2xl font-semibold shadow-lg hover:bg-[#C8941F] hover:text-white transition-all flex items-center gap-2"
              >
                <LogIn className="w-5 h-5" />
                <span>تسجيل الدخول</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onGetStarted}
                className="px-6 py-3 bg-gradient-to-r from-[#C8941F] to-[#8B4513] text-white rounded-2xl font-semibold shadow-lg"
              >
                ابدأ الآن
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-xl rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-[#C8941F]" />
                <span className="text-sm text-gray-700">الحل الأمثل للشركات</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                نظم ملفاتك
                <span className="block bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">
                  بطريقة احترافية
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                BLB AUTO يوفر لك نظام متكامل لإدارة وتنظيم الملفات الرقمية لشركتك بكفاءة وأمان عاليين. طوّر بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#C8941F] font-semibold hover:underline">Hoska Dev</a>
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-gradient-to-r from-[#C8941F] to-[#8B4513] text-white rounded-2xl font-semibold shadow-xl flex items-center gap-2"
                >
                  ابدأ الآن
                  <ArrowLeft className="w-5 h-5" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => window.scrollTo({ top: document.getElementById('download')?.offsetTop, behavior: 'smooth' })}
                  className="px-8 py-4 bg-white/80 backdrop-blur-xl text-[#C8941F] rounded-2xl font-semibold shadow-lg flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  تحميل التطبيق
                </motion.button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-2xl font-bold text-[#C8941F]">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - App Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="relative">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[3rem] blur-3xl opacity-20"></div>
                
                {/* Phone Mockup */}
                <div className="relative bg-white/90 backdrop-blur-xl rounded-[3rem] p-4 shadow-2xl border-2 border-white">
                  <div className="bg-gradient-to-br from-[#FFF8DC] to-[#FAEBD7] rounded-[2.5rem] p-8 aspect-[9/16]">
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-lg">
                        <img src={logoImage} alt="BLB AUTO" className="w-full h-full object-contain" />
                      </div>
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-[#C8941F] rounded-full"></div>
                        <div className="w-2 h-2 bg-[#8B4513] rounded-full"></div>
                        <div className="w-2 h-2 bg-[#C8941F] rounded-full"></div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 shadow-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-[#C8941F] to-[#8B4513] rounded-xl flex items-center justify-center">
                              <FileCheck className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <div className="h-3 bg-gray-300/50 rounded-full mb-2" style={{ width: `${70 + i * 10}%` }}></div>
                              <div className="h-2 bg-gray-200/50 rounded-full" style={{ width: `${50 + i * 5}%` }}></div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white/30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              مميزات <span className="bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">استثنائية</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نوفر لك أفضل الأدوات والتقنيات لإدارة ملفاتك بكفاءة عالية
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-lg border border-white h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#C8941F] to-[#8B4513] rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              آراء <span className="bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">عملائنا</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف تجارب عملائنا الناجحة مع BLB AUTO
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-lg border border-white h-full">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#C8941F] text-[#C8941F]" />
                    ))}
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>

                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-r from-[#C8941F] to-[#8B4513]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Download className="w-20 h-20 text-white mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">
              حمّل التطبيق الآن
            </h2>
            <p className="text-xl text-white/90 mb-8">
              متوفر على جميع المنصات - ابدأ تجربتك المجانية اليوم
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="px-8 py-4 bg-white text-[#C8941F] rounded-2xl font-semibold shadow-xl flex items-center gap-3"
              >
                <Download className="w-5 h-5" />
                تحميل للأندرويد
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                className="px-8 py-4 bg-white text-[#C8941F] rounded-2xl font-semibold shadow-xl flex items-center gap-3"
              >
                <Download className="w-5 h-5" />
                تحميل للآيفون
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[3rem] blur-3xl opacity-20"></div>
            
            <div className="relative bg-white/80 backdrop-blur-xl rounded-[3rem] p-12 shadow-2xl border-2 border-white text-center">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                جاهز للبدء؟
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                انضم إلى آلاف الشركات التي تثق في BLB AUTO
              </p>

              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-gradient-to-r from-[#C8941F] to-[#8B4513] text-white rounded-2xl font-semibold shadow-xl"
                >
                  ابدأ تجربتك المجانية
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onContact}
                  className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-semibold shadow-xl"
                >
                  تواصل مع المبيعات
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white p-2">
                  <img src={logoImage} alt="BLB AUTO" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">BLB AUTO</h3>
                  <p className="text-xs text-gray-400">ترتيب ملفات رقمية</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                الحل الأمثل لإدارة وتنظيم الملفات الرقمية للشركات
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#C8941F] transition-colors">الرئيسية</button></li>
                <li><button onClick={onBlog} className="hover:text-[#C8941F] transition-colors">المدونة</button></li>
                <li><button onClick={onContact} className="hover:text-[#C8941F] transition-colors">تواصل معنا</button></li>
                <li><button onClick={onGetStarted} className="hover:text-[#C8941F] transition-colors">ابدأ الآن</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#C8941F] transition-colors">مركز المساعدة</a></li>
                <li><a href="#" className="hover:text-[#C8941F] transition-colors">الأسئلة الشائعة</a></li>
                <li><a href="#" className="hover:text-[#C8941F] transition-colors">سياسة الخصوصية</a></li>
                <li><a href="#" className="hover:text-[#C8941F] transition-colors">الشروط والأحكام</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>info@blbauto.site</li>
                <li>+966 50 123 4567</li>
                <li>الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              © 2026 BLB AUTO. جميع الحقوق محفوظة. 
              <span className="mx-2">|</span>
              تطوير بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#C8941F] hover:underline font-semibold">Hoska Dev</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}