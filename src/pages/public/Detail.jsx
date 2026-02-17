import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import {
  ArrowLeft,
  Bike,
  CreditCard,
  Calendar,
  Tag,
  MessageCircle,
  Loader2,
  Info,
} from 'lucide-react';

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Detail() {
  const { id } = useParams();
  const [moto, setMoto] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMoto() {
      const { data } = await supabase
        .from('motorcycles')
        .select('*')
        .eq('id', id)
        .eq('is_published', true)
        .single();
      setMoto(data);
      setLoading(false);
    }
    fetchMoto();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!moto) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <Bike className="w-20 h-20 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700 mb-2">Motor Tidak Ditemukan</h2>
        <p className="text-slate-400 mb-6">Motor yang Anda cari mungkin sudah tidak tersedia.</p>
        <Link
          to="/motorcycles"
          className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const waMessage = encodeURIComponent(
    `Halo, saya tertarik dengan ${moto.name} (${formatPrice(moto.price)}). Bisa info lebih lanjut?`
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/motorcycles"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Katalog
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="relative aspect-[4/3] bg-slate-50">
              {moto.image_url ? (
                <img
                  src={moto.image_url}
                  alt={moto.name}
                  className="w-full h-full object-contain p-8"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Bike className="w-24 h-24 text-slate-300" />
                </div>
              )}
              <span className="absolute top-4 left-4 px-4 py-1.5 bg-blue-600 text-white text-sm font-semibold rounded-full">
                {moto.type}
              </span>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-1.5 text-sm text-blue-600 font-medium mb-2">
              <Tag className="w-4 h-4" />
              {moto.type}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              {moto.name}
            </h1>

            {/* Price Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white mb-6">
              <p className="text-blue-200 text-sm font-medium">Harga OTR</p>
              <p className="text-3xl sm:text-4xl font-extrabold mt-1">{formatPrice(moto.price)}</p>
              <div className="grid grid-cols-2 gap-4 mt-5 pt-5 border-t border-blue-500/30">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <CreditCard className="w-4 h-4 text-blue-300" />
                    <span className="text-blue-200 text-xs">DP Mulai Dari</span>
                  </div>
                  <p className="text-xl font-bold">{formatPrice(moto.dp)}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-blue-300" />
                    <span className="text-blue-200 text-xs">Cicilan/Bulan</span>
                  </div>
                  <p className="text-xl font-bold">{formatPrice(moto.installment)}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            {moto.description && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-5 h-5 text-slate-400" />
                  <h3 className="font-semibold text-slate-900">Deskripsi</h3>
                </div>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                  {moto.description}
                </p>
              </div>
            )}

            {/* CTA */}
            <div className="mt-auto">
              <a
                href={`https://wa.me/6281234567890?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 min-h-[44px] text-lg"
              >
                <MessageCircle className="w-6 h-6" />
                Tanya via WhatsApp
              </a>
              <p className="text-center text-sm text-slate-400 mt-3">
                Respon cepat, langsung terhubung dengan sales kami
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
