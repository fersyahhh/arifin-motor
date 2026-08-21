import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Search, Filter, Bike, X, SlidersHorizontal, Loader2 } from 'lucide-react';
import MotorcycleInquiryModal from '../../components/public/MotorcycleInquiryModal';
import { motion } from 'framer-motion';

const TYPES = ['Semua', 'Matic', 'Sport', 'Bebek'];

function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Listing() {
  const [motorcycles, setMotorcycles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Semua');
  const [priceRange, setPriceRange] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedMotorcycle, setSelectedMotorcycle] = useState(null);
  const [showInquiryModal, setShowInquiryModal] = useState(false);

  const fetchMotorcycles = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('motorcycles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching motorcycles:', error);
    } else {
      setMotorcycles(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMotorcycles();

    // Real-time subscription
    const channel = supabase
      .channel('motorcycles-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'motorcycles',
        },
        (payload) => {
          console.log('Change received!', payload);
          fetchMotorcycles(); // Refresh the list
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const filtered = motorcycles.filter((m) => {
    const searchText = `${m.brand} ${m.model}`.toLowerCase();
    const matchSearch = searchText.includes(search.toLowerCase());
    const matchType = typeFilter === 'Semua' || m.motor_type === typeFilter;
    let matchPrice = true;
    if (priceRange === 'under15') matchPrice = m.price < 15000000;
    else if (priceRange === '15to25') matchPrice = m.price >= 15000000 && m.price <= 25000000;
    else if (priceRange === '25to35') matchPrice = m.price >= 25000000 && m.price <= 35000000;
    else if (priceRange === 'over35') matchPrice = m.price > 35000000;
    return matchSearch && matchType && matchPrice;
  });

  const activeFilterCount =
    (typeFilter !== 'Semua' ? 1 : 0) + (priceRange ? 1 : 0);

  const handleMotorcycleClick = (motorcycle) => {
    setSelectedMotorcycle(motorcycle);
    setShowInquiryModal(true);
  };

  const handleCloseModal = () => {
    setShowInquiryModal(false);
    setSelectedMotorcycle(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Katalog Motor</h1>
          <p className="mt-2 text-slate-300">Temukan motor yang sesuai dengan kebutuhan Anda</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari motor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden inline-flex items-center justify-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium min-h-[44px]"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filter
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Desktop Filters */}
        <div className="hidden sm:flex flex-wrap items-center gap-3 mb-8">
          {/* Type Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-slate-400" />
            {TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all min-h-[44px] ${
                  typeFilter === type
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-200 hover:text-blue-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="w-px h-8 bg-slate-200" />

          {/* Price Range */}
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none min-h-[44px]"
          >
            <option value="">Semua Harga</option>
            <option value="under15">Di bawah 15 Juta</option>
            <option value="15to25">15 – 25 Juta</option>
            <option value="25to35">25 – 35 Juta</option>
            <option value="over35">Di atas 35 Juta</option>
          </select>

          {activeFilterCount > 0 && (
            <button
              onClick={() => {
                setTypeFilter('Semua');
                setPriceRange('');
              }}
              className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              Reset
            </button>
          )}
        </div>

        {/* Mobile Filters Panel */}
        {showFilters && (
          <div className="sm:hidden bg-white border border-slate-200 rounded-2xl p-4 mb-6 animate-fade-in space-y-4">
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">Tipe Motor</p>
              <div className="flex flex-wrap gap-2">
                {TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all min-h-[44px] ${
                      typeFilter === type
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-2">Rentang Harga</p>
              <select
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 outline-none min-h-[44px]"
              >
                <option value="">Semua Harga</option>
                <option value="under15">Di bawah 15 Juta</option>
                <option value="15to25">15 – 25 Juta</option>
                <option value="25to35">25 – 35 Juta</option>
                <option value="over35">Di atas 35 Juta</option>
              </select>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Bike className="w-20 h-20 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-600 mb-2">Motor tidak ditemukan</h3>
            <p className="text-slate-400 mb-6">Coba ubah kata kunci pencarian atau filter Anda</p>
            <button
              onClick={() => {
                setSearch('');
                setTypeFilter('Semua');
                setPriceRange('');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors min-h-[44px]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            <p className="text-sm text-slate-500 mb-4">
              Menampilkan {filtered.length} motor
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((moto, index) => (
                <motion.div
                  key={moto.id}
                  onClick={() => handleMotorcycleClick(moto)}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 cursor-pointer"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                >
                  <div className="relative h-48 bg-slate-100 overflow-hidden">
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
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                      {moto.brand} {moto.model}
                    </h3>
                    <p className="text-xs text-slate-500 mb-1">{moto.year}</p>
                    {moto.description && (
                      <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                        {moto.description}
                      </p>
                    )}
                    <p className="text-lg font-bold text-blue-600 mt-1">
                      {formatPrice(moto.price)}
                    </p>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                      <div>
                        <p className="text-xs text-slate-400">DP mulai</p>
                        <p className="text-sm font-semibold text-slate-700">
                          {formatPrice(moto.down_payment || 0)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-slate-400">Cicilan/bln</p>
                        <p className="text-sm font-semibold text-emerald-600">
                          {formatPrice(moto.monthly_installment || 0)}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      {showInquiryModal && selectedMotorcycle && (
        <MotorcycleInquiryModal
          motorcycle={selectedMotorcycle}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
