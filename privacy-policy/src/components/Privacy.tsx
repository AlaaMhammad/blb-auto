import { motion } from 'motion/react';
import { Shield, Lock, Eye, Database, UserCheck, FileText, AlertCircle } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  const privacySections = [
    {
      id: 1,
      title: 'جمع المعلومات',
      icon: Database,
      gradient: 'from-[#C8941F] to-[#D4A257]',
      content: 'نقوم بجمع المعلومات التي تقدمها عند إنشاء حساب أو حجز خدمة، بما في ذلك الاسم والبريد الإلكتروني ورقم الهاتف. نستخدم هذه المعلومات لتقديم خدماتنا وتحسين تجربتك.',
      emoji: '📊',
    },
    {
      id: 2,
      title: 'استخدام المعلومات',
      icon: Eye,
      gradient: 'from-[#D4A257] to-[#E8C57C]',
      content: 'نستخدم معلوماتك الشخصية لتنفيذ طلباتك، التواصل معك، تحسين خدماتنا، وإرسال تحديثات مهمة. لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك.',
      emoji: '🎯',
    },
    {
      id: 3,
      title: 'حماية البيانات',
      icon: Lock,
      gradient: 'from-[#C8941F] to-[#8B4513]',
      content: 'نستخدم تقنيات تشفير متقدمة لحماية بياناتك. جميع المعلومات الحساسة يتم تشفيرها أثناء النقل والتخزين. نلتزم بأعلى معايير الأمان السيبراني.',
      emoji: '🔒',
    },
    {
      id: 4,
      title: 'حقوقك',
      icon: UserCheck,
      gradient: 'from-[#8B4513] to-[#C8941F]',
      content: 'لك الحق في الوصول إلى معلوماتك الشخصية، تعديلها، أو حذفها في أي وقت. يمكنك أيضاً طلب نسخة من بياناتك أو إلغاء الاشتراك من رسائلنا التسويقية.',
      emoji: '✅',
    },
    {
      id: 5,
      title: 'ملفات تعريف الارتباط',
      icon: FileText,
      gradient: 'from-[#E8C57C] to-[#D4A257]',
      content: 'نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربة الاستخدام وتذكر تفضيلاتك. يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك.',
      emoji: '🍪',
    },
    {
      id: 6,
      title: 'التحديثات',
      icon: AlertCircle,
      gradient: 'from-[#C8941F] to-[#D4A257]',
      content: 'قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنقوم بإخطارك بأي تغييرات مهمة عبر البريد الإلكتروني أو من خلال التطبيق. آخر تحديث: يناير 2024.',
      emoji: '🔔',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8DC] via-[#FAEBD7] to-[#FFF8DC] pb-32" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-br from-[#C8941F]/10 to-[#8B4513]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-10 w-72 h-72 bg-gradient-to-br from-[#E8C57C]/10 to-[#D4A257]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#C8941F]/10 via-transparent to-[#8B4513]/10"></div>
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative px-6 pt-8 pb-6"
        >
          <div className="max-w-md mx-auto">
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="inline-block mb-4"
              >
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#C8941F] to-[#8B4513] p-[3px] shadow-2xl">
                  <div className="w-full h-full rounded-3xl bg-white flex items-center justify-center">
                    <Shield className="w-10 h-10 text-[#8B4513]" />
                  </div>
                </div>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold bg-gradient-to-r from-[#8B4513] to-[#C8941F] bg-clip-text text-transparent mb-2"
              >
                سياسة الخصوصية
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-gray-600"
              >
                حماية بياناتك أولويتنا
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Privacy Sections */}
      <div className="max-w-md mx-auto px-6 relative">
        <div className="space-y-4">
          {privacySections.map((section, index) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="group relative"
            >
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-r ${section.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity`}></div>
              
              {/* Card */}
              <div className="relative bg-white/70 backdrop-blur-xl border-2 border-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
                <div className="flex items-start gap-4 mb-4">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${section.gradient} rounded-2xl p-[2px] flex-shrink-0`}>
                    <div className="w-full h-full rounded-2xl bg-white/90 flex items-center justify-center">
                      <section.icon className="w-7 h-7 text-[#8B4513]" />
                    </div>
                  </div>
                  
                  {/* Title and Emoji */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-[#8B4513] text-lg">
                        {section.title}
                      </h3>
                      <span className="text-2xl">{section.emoji}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="bg-gradient-to-r from-[#FFF8DC] to-[#FAEBD7] rounded-2xl p-4 border border-white">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact for Privacy Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-3xl blur-xl opacity-30"></div>
          
          <div className="relative bg-white/70 backdrop-blur-xl border-2 border-white rounded-3xl p-6 shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C8941F] to-[#8B4513] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold bg-gradient-to-r from-[#8B4513] to-[#C8941F] bg-clip-text text-transparent mb-2">
                لديك أسئلة حول الخصوصية؟
              </h3>
              <p className="text-sm text-gray-700 mb-4">
                تواصل معنا في أي وقت للاستفسار عن سياسة الخصوصية
              </p>
              <div className="bg-gradient-to-r from-[#FFF8DC] to-[#FAEBD7] rounded-2xl p-3 border border-white">
                <p className="text-sm font-medium text-[#8B4513]">
                  📧 privacy@blbauto.shop
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Last Updated */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-6"
        >
          <div className="bg-gradient-to-r from-[#FFF8DC] to-[#FAEBD7] border-2 border-white rounded-3xl p-4 text-center shadow-lg">
            <p className="text-xs text-gray-600">
              آخر تحديث: <span className="font-bold text-[#8B4513]">يناير 2024</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              نلتزم بحماية خصوصيتك وفقاً لأعلى المعايير الدولية
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}