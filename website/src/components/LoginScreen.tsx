import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, LogIn } from 'lucide-react';
import logo from 'figma:asset/72dc92d9bef40049ccee93b673e5aadc6fa6caf8.png';

interface LoginScreenProps {
  onBack: () => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
}

export function LoginScreen({ onBack, onForgotPassword, onSignUp }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // محاكاة عملية تسجيل الدخول
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert('تسجيل الدخول سيكون متاحاً قريباً! 🚀');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8DC] via-[#FAEBD7] to-[#FFF8DC] flex items-center justify-center p-4" dir="rtl">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[#C8941F]/20 to-[#8B4513]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-[#8B4513]/20 to-[#C8941F]/20 rounded-full blur-3xl"
        />
      </div>

      {/* Login Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Glass Card */}
        <div className="relative bg-white/80 backdrop-blur-2xl rounded-[2rem] shadow-2xl border-2 border-white overflow-hidden">
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#C8941F]/5 via-transparent to-[#8B4513]/5 pointer-events-none" />
          
          {/* Content */}
          <div className="relative p-8">
            {/* Back Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onBack}
              className="absolute top-6 left-6 w-10 h-10 rounded-full bg-gradient-to-br from-[#C8941F] to-[#8B4513] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            {/* Logo */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-6"
            >
              <div className="relative">
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(200, 148, 31, 0.3)",
                      "0 0 40px rgba(200, 148, 31, 0.5)",
                      "0 0 20px rgba(200, 148, 31, 0.3)",
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="w-24 h-24 rounded-3xl bg-gradient-to-br from-white to-[#FFF8DC] p-3 shadow-xl"
                >
                  <img src={logo} alt="BLB AUTO" className="w-full h-full object-contain" />
                </motion.div>
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-8"
            >
              <h1 className="text-3xl font-bold bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent mb-2">
                تسجيل الدخول
              </h1>
              <p className="text-gray-600">
                مرحباً بعودتك إلى BLB AUTO
              </p>
            </motion.div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  البريد الإلكتروني
                </label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C8941F]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="example@email.com"
                    className="w-full pr-12 pl-4 py-4 rounded-2xl bg-white/50 border-2 border-gray-200 focus:border-[#C8941F] focus:outline-none transition-all text-right"
                  />
                </div>
              </motion.div>

              {/* Password Input */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  كلمة المرور
                </label>
                <div className="relative">
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#C8941F]">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full pr-12 pl-12 py-4 rounded-2xl bg-white/50 border-2 border-gray-200 focus:border-[#C8941F] focus:outline-none transition-all text-right"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C8941F] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </motion.div>

              {/* Forgot Password */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-left"
              >
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-sm text-[#C8941F] hover:text-[#8B4513] transition-colors font-medium"
                >
                  نسيت كلمة المرور؟
                </button>
              </motion.div>

              {/* Login Button */}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#C8941F] to-[#8B4513] text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <LogIn className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <>
                    <LogIn className="w-6 h-6" />
                    <span>تسجيل الدخول</span>
                  </>
                )}
              </motion.button>

              {/* Sign Up Link */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-center pt-4"
              >
                <p className="text-gray-600">
                  ليس لديك حساب؟{' '}
                  <button
                    type="button"
                    onClick={onSignUp}
                    className="text-[#C8941F] hover:text-[#8B4513] transition-colors font-bold"
                  >
                    سجل الآن
                  </button>
                </p>
              </motion.div>
            </form>
          </div>
        </div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-6 text-sm text-gray-600"
        >
          <p>
            بتسجيل الدخول، أنت توافق على{' '}
            <button className="text-[#C8941F] hover:underline">
              الشروط والأحكام
            </button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}