import { useState } from 'react';
import { X, MessageCircle, User, Phone, Images } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageCarousel from './ImageCarousel';

const salesContacts = [
  { name: 'Alvin', phone: '+6285771545675' },
  { name: 'Bimo', phone: '+6289523665863' },
  { name: 'Kiki', phone: '+6285891437399' },
  { name: 'Lutfi', phone: '+6289688660837' },
  { name: 'Riki', phone: '+6285810091460' },
  { name: 'Rijik', phone: '+62895376902406' },
  { name: 'Cilek', phone: '+6281297903623' },
  { name: 'Rifki', phone: '+6289503896419' },
  { name: 'Shanum', phone: '+6281998404520' },
];

function MotorcycleInquiryModal({ motorcycle, onClose }) {
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [showGallery, setShowGallery] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const isFormValid = userName.trim() !== '' && userPhone.trim() !== '';

  const handleWhatsAppClick = (salesPerson) => {
    if (!isFormValid) return;

    const motorcycleName = `${motorcycle.brand} ${motorcycle.model} ${motorcycle.year}`;
    const message = `Halo, saya ${userName}. Saya tertarik dengan ${motorcycleName}. Nomor WA saya ${userPhone}. Bisakah saya dapat detailnya?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${salesPerson.phone}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleOverlayClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div 
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.3, type: "spring", damping: 25 }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-2xl font-bold text-gray-900">Contact Sales</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Motorcycle Info */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center gap-4">
              {motorcycle.image_url && (
                <div className="relative">
                  <img
                    src={motorcycle.image_url}
                    alt={`${motorcycle.brand} ${motorcycle.model}`}
                    className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-80 transition"
                    onClick={() => setShowGallery(true)}
                  />
                  {motorcycle.images && motorcycle.images.length > 1 && (
                    <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Images size={12} />
                      {motorcycle.images.length}
                    </div>
                  )}
                </div>
              )}
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900">
                  {motorcycle.brand} {motorcycle.model}
                </h3>
                <p className="text-sm text-gray-600 mb-1">{motorcycle.year} • {motorcycle.motor_type}</p>
                <p className="text-xl font-bold text-blue-600 mt-1">
                  {formatPrice(motorcycle.price)}
                </p>
              </div>
            </div>
            {motorcycle.images && motorcycle.images.length > 0 && (
              <button
                onClick={() => setShowGallery(true)}
                className="mt-3 w-full flex items-center justify-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition text-sm font-medium"
              >
                <Images size={16} />
                Lihat {motorcycle.images.length} Foto
              </button>
            )}
          </div>

          {motorcycle.description && (
            <div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">Description</h3>
              <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                {motorcycle.description}
              </p>
            </div>
          )}

          {/* User Information Form */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 text-lg">Your Information</h3>
            
            {/* Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="Enter your full name"
                />
              </div>
            </div>

            {/* WhatsApp Number Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                WhatsApp Number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="e.g. 081234567890"
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Enter your WhatsApp number (with country code if international)
              </p>
            </div>
          </div>

          {/* Validation Message */}
          {!isFormValid && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800">
                Please fill in your name and WhatsApp number to contact our sales team.
              </p>
            </div>
          )}

          {/* Sales Contact Buttons */}
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 text-lg">Choose Sales Person</h3>
            <p className="text-sm text-gray-600">
              Select a sales representative to chat with on WhatsApp
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {salesContacts.map((sales) => (
                <button
                  key={sales.phone}
                  onClick={() => handleWhatsAppClick(sales)}
                  disabled={!isFormValid}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition ${
                    isFormValid
                      ? 'bg-green-600 text-white hover:bg-green-700 active:scale-95'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <MessageCircle size={20} />
                  Chat with {sales.name}
                </button>
              ))}
            </div>
          </div>

          {/* Info Note */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              <span className="font-semibold">Note:</span> Clicking a button will open WhatsApp with a pre-filled message. 
              You can edit the message before sending.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Image Gallery */}
      <AnimatePresence>
        {showGallery && (
          <ImageCarousel
            images={motorcycle.images || [motorcycle.image_url]}
            motorcycleName={`${motorcycle.brand} ${motorcycle.model} ${motorcycle.year}`}
            onClose={() => setShowGallery(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default MotorcycleInquiryModal;
