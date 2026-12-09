import { motion } from 'motion/react';
import { ArrowRight, Calendar, User, ChevronLeft } from 'lucide-react';
import logoImage from 'figma:asset/72dc92d9bef40049ccee93b673e5aadc6fa6caf8.png';

interface BlogPageProps {
  onBack: () => void;
  onArticle: (id: number) => void;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'تطوير تطبيقات الويب الحديثة: رحلة من الفكرة إلى الإطلاق',
    excerpt: 'استكشف كيف تحول Hoska Dev الأفكار إلى تطبيقات ويب متطورة باستخدام أحدث التقنيات والأدوات. تعرف على عملية التطوير الكاملة من التخطيط إلى الإطلاق...',
    date: '2026-02-20',
    author: 'فريق Hoska Dev',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    category: 'تطوير',
    readTime: '8 دقائق'
  },
  {
    id: 2,
    title: 'الأرشفة الرقمية: مستقبل إدارة المستندات في الشركات',
    excerpt: 'كيف يمكن للأرشفة الرقمية أن تحول عملك؟ تعرف على أفضل الممارسات والحلول التقنية من Hoska Dev لتنظيم وحماية ملفاتك الرقمية...',
    date: '2026-02-18',
    author: 'أحمد المطوّر',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800',
    category: 'أرشفة',
    readTime: '10 دقائق'
  },
  {
    id: 3,
    title: 'أمان تطبيقات الويب: دليل شامل للحماية والتشفير',
    excerpt: 'تعلم كيف تحمي Hoska Dev تطبيقاتها من التهديدات السيبرانية. دليل متكامل لأفضل ممارسات الأمان في تطوير تطبيقات الويب الحديثة...',
    date: '2026-02-15',
    author: 'سارة الأمن السيبراني',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800',
    category: 'أمان',
    readTime: '12 دقيقة'
  }
];

export function BlogPage({ onBack, onArticle }: BlogPageProps) {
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
                  مدونة BLB AUTO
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
              مدونة <span className="bg-gradient-to-r from-[#C8941F] to-[#8B4513] bg-clip-text text-transparent">BLB AUTO</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              أحدث المقالات والنصائح حول تطوير البرمجيات، الأرشفة الرقمية، والأمان السيبراني
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => onArticle(post.id)}
                className="cursor-pointer group"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#C8941F] to-[#8B4513] rounded-[2rem] blur-xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                
                <div className="relative bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-lg border border-white overflow-hidden h-full">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-[#C8941F] to-[#8B4513] text-white text-sm rounded-full font-semibold">
                      {post.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{post.author}</span>
                      </div>
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                      <div className="flex items-center gap-2 text-[#C8941F] font-semibold group-hover:gap-3 transition-all">
                        <span>اقرأ المزيد</span>
                        <ChevronLeft className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#C8941F] to-[#8B4513]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              اشترك في نشرتنا البريدية
            </h2>
            <p className="text-lg text-white/90 mb-6">
              احصل على أحدث المقالات والنصائح مباشرة في بريدك الإلكتروني
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-6 py-3 rounded-xl text-gray-900 outline-none"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold"
              >
                اشترك الآن
              </motion.button>
            </div>
          </motion.div>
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
