import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import logoImage from 'figma:asset/72dc92d9bef40049ccee93b673e5aadc6fa6caf8.png';

interface ContactPageProps {
  onBack: () => void;
}

export function ContactPage({ onBack }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8DC] via-[#FAEBD7] to-[#FFF8DC]" dir="rtl">
      {/* Header */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 backdrop-blur-xl border-b border-[#C8941F]/20 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-xl rounded-xl text-gray-700 hover:text-[#C8941F] transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </motion.button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white p-2 shadow-lg">
                <img src={logoImage} alt="BLB AUTO" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">
                  تواصل معنا
                </h1>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hero Section */}
      <section className="pt-20 pb-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              نحن هنا <span className="bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">لمساعدتك</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              تواصل معنا في أي وقت - فريقنا جاهز للإجابة على استفساراتك ومساعدتك في بدء رحلتك الرقمية
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-2xl opacity-10"></div>
              
              <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 shadow-lg border border-white">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">أرسل لنا رسالة</h2>

                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">تم الإرسال بنجاح!</h3>
                    <p className="text-gray-600">شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-xl rounded-xl border border-gray-200 focus:border-[#C8941F] outline-none transition-colors"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">البريد الإلكتروني *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-xl rounded-xl border border-gray-200 focus:border-[#C8941F] outline-none transition-colors"
                        placeholder="example@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">رقم الهاتف</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-xl rounded-xl border border-gray-200 focus:border-[#C8941F] outline-none transition-colors"
                        placeholder="+966 50 123 4567"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">اسم الشركة</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-xl rounded-xl border border-gray-200 focus:border-[#C8941F] outline-none transition-colors"
                        placeholder="اسم شركتك"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">رسالتك *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-white/60 backdrop-blur-xl rounded-xl border border-gray-200 focus:border-[#C8941F] outline-none transition-colors resize-none"
                        placeholder="كيف يمكننا مساعدتك؟"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full px-6 py-4 bg-gradient-to-r from-[#C8941F] to-[#8B4513] text-white rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      إرسال الرسالة
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Contact Cards */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 shadow-lg border border-white">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#C8941F] to-[#8B4513] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">البريد الإلكتروني</h3>
                      <p className="text-gray-600 mb-2">راسلنا في أي وقت</p>
                      <a href="mailto:info@blbauto.site" className="text-[#C8941F] font-semibold hover:underline">
                        info@blbauto.site
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 shadow-lg border border-white">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#C8941F] to-[#8B4513] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">الهاتف</h3>
                      <p className="text-gray-600 mb-2">اتصل بنا من الأحد - الخميس</p>
                      <a href="tel:+966501234567" className="text-[#C8941F] font-semibold hover:underline" dir="ltr">
                        +966 50 123 4567
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] p-6 shadow-lg border border-white">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#C8941F] to-[#8B4513] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">العنوان</h3>
                      <p className="text-gray-600 mb-2">زرنا في مكتبنا</p>
                      <p className="text-[#C8941F] font-semibold">
                        الرياض، المملكة العربية السعودية
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hoska Dev Info */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-20"></div>
                
                <div className="relative bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] p-6 shadow-lg text-white">
                  <h3 className="text-xl font-bold mb-3">طوّر بواسطة Hoska Dev</h3>
                  <p className="text-white/90 mb-4 leading-relaxed">
                    BLB AUTO هو أحد مشاريع شركة Hoska Dev المتخصصة في تطوير تطبيقات الويب والهاتف المحمول بأحدث التقنيات.
                  </p>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href="https://hoskadev.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 bg-white text-[#C8941F] rounded-xl font-semibold shadow-lg"
                  >
                    زيارة موقع Hoska Dev
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400 text-sm">
          <p>
            © 2026 BLB AUTO. جميع الحقوق محفوظة. 
            <span className="mx-2">|</span>
            تطوير بواسطة <a href="https://hoskadev.com" target="_blank" rel="noopener noreferrer" className="text-[#C8941F] hover:underline font-semibold">Hoska Dev</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
