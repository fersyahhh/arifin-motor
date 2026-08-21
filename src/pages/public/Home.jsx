import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { ArrowRight, ShieldCheck, CreditCard, Truck, Star, Bike, ChevronRight } from 'lucide-react';
import MotorcycleInquiryModal from '../../components/public/MotorcycleInquiryModal';
import TestimonialCarousel from '../../components/public/TestimonialCarousel';
import { motion } from 'framer-motion';

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMotorcycle, setSelectedMotorcycle] = useState(null);
  const [showInquiryModal, setShowInquiryModal] = useState(false);

  useEffect(() => {
    fetchFeatured();

    // Real-time subscription
    const channel = supabase
      .channel('motorcycles-home')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'motorcycles',
        },
        () => {
          fetchFeatured(); // Refresh when data changes
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function fetchFeatured() {
    const { data, error } = await supabase
      .from('motorcycles')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(6);

    if (error) {
      console.error('Error fetching motorcycles:', error);
    } else {
      setFeatured(data || []);
    }
    setLoading(false);
  }

  const handleMotorcycleClick = (motorcycle) => {
    setSelectedMotorcycle(motorcycle);
    setShowInquiryModal(true);
  };

  const handleCloseModal = () => {
    setShowInquiryModal(false);
    setSelectedMotorcycle(null);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
        {/* Decorative backgrounds */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-700 rounded-full blur-[128px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <motion.div 
            className="max-w-3xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span className="text-sm text-blue-300 font-medium">Dealer Terpercaya</span>
            </motion.div>
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Temukan Motor
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Impianmu
              </span>
            </motion.h1>
            <motion.p 
              className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Arifin Motor menyediakan berbagai pilihan motor berkualitas dengan harga terjangkau dan cicilan ringan. Temukan motor impian Anda sekarang!
            </motion.p>
            <motion.div 
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link
                to="/motorcycles"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 min-h-[44px]"
              >
                Lihat Semua Motor
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="https://wa.me/6289503896419"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-300 min-h-[44px]"
              >
                Hubungi Kami
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Kenapa Pilih Arifin Motor?</h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              Kami berkomitmen memberikan pelayanan terbaik untuk setiap pelanggan
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: 'Terpercaya',
                desc: 'Dealer resmi dengan garansi dan legalitas terjamin.',
                color: 'blue',
              },
              {
                icon: CreditCard,
                title: 'Cicilan Ringan',
                desc: 'Pilihan cicilan fleksibel yang sesuai budget Anda.',
                color: 'emerald',
              },
              {
                icon: Truck,
                title: 'Pengiriman Cepat',
                desc: 'Motor diantar langsung ke rumah Anda dengan aman.',
                color: 'violet',
              },
              {
                icon: Star,
                title: 'Harga Terbaik',
                desc: 'Harga OTR kompetitif dan transparan tanpa biaya tersembunyi.',
                color: 'amber',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="group p-6 bg-slate-50 hover:bg-white rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    item.color === 'blue'
                      ? 'bg-blue-100 text-blue-600'
                      : item.color === 'emerald'
                      ? 'bg-emerald-100 text-emerald-600'
                      : item.color === 'violet'
                      ? 'bg-violet-100 text-violet-600'
                      : 'bg-amber-100 text-amber-600'
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Motorcycles */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Motor Terbaru</h2>
              <p className="mt-2 text-slate-500">Koleksi terbaru yang siap Anda bawa pulang</p>
            </div>
            <Link
              to="/motorcycles"
              className="hidden sm:flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors"
            >
              Lihat Semua
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-48 bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-3/4" />
                    <div className="h-3 bg-slate-200 rounded w-1/2" />
                    <div className="h-3 bg-slate-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="text-center py-16">
              <Bike className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Belum ada motor tersedia</h3>
              <p className="text-slate-400">Motor baru akan segera hadir. Stay tuned!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featured.map((moto, index) => (
                <motion.div
                  key={moto.id}
                  onClick={() => handleMotorcycleClick(moto)}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <div className="relative h-48 sm:h-52 bg-slate-100 overflow-hidden">
                    {moto.image_url ? (
                      <img
                        src={moto.image_url}
                        alt={`${moto.brand} ${moto.model}`}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Bike className="w-16 h-16 text-slate-300" />
                      </div>
                    )}
                    <span className="absolute top-3 left-3 px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                      {moto.motor_type}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {moto.brand} {moto.model}
                    </h3>
                    <p className="text-xs text-slate-500 mb-1">{moto.year}</p>
                    {moto.description && (
                      <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                        {moto.description}
                      </p>
                    )}
                    <p className="text-xl font-bold text-blue-600 mt-2">
                      {formatPrice(moto.price)}
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                      <div>
                        <p className="text-xs text-slate-400">DP mulai dari</p>
                        <p className="text-sm font-semibold text-slate-700">
                          {formatPrice(moto.down_payment || 0)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Cicilan/bulan</p>
                        <p className="text-sm font-semibold text-emerald-600">
                          {formatPrice(moto.monthly_installment || 0)}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="sm:hidden mt-8 text-center">
            <Link
              to="/motorcycles"
              className="inline-flex items-center gap-1 text-blue-600 font-medium"
            >
              Lihat Semua Motor
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Siap Punya Motor Baru?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Hubungi kami sekarang untuk konsultasi gratis dan dapatkan penawaran terbaik!
          </p>
          <a
            href="https://wa.me/6289503896419?text=Halo%2C%20saya%20tertarik%20dengan%20motor%20di%20ArifinMotor99"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 shadow-lg shadow-blue-800/25 transition-all duration-300 min-h-[44px]"
          >
            Chat via WhatsApp
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {showInquiryModal && selectedMotorcycle && (
        <MotorcycleInquiryModal
          motorcycle={selectedMotorcycle}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}
