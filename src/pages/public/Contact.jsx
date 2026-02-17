import { MapPin, Phone, Clock, MessageCircle, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">Hubungi Kami</h1>
          <p className="mt-2 text-slate-300">Kami siap membantu Anda menemukan motor impian</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Informasi Kontak</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Alamat</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Jl. Kihajar Dewantoro, RT.003/RW.002, Gondrong, 
                      <br />
                      Kec. Cipondoh, Kota Tangerang, Banten 15146
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Telepon</h3>
                    <p className="text-sm text-slate-500 mt-1">+62 895 0389 6419</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-violet-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Email</h3>
                    <p className="text-sm text-slate-500 mt-1">rifqihafidzarifin@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex-shrink-0 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">Jam Operasional</h3>
                    <div className="text-sm text-slate-500 mt-1 space-y-0.5">
                      <p>Setiap Hari</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
              <h2 className="text-xl font-bold mb-2">Chat Langsung via WhatsApp</h2>
              <p className="text-green-100 text-sm mb-6">
                Dapatkan respon cepat dari tim sales kami. Klik tombol di bawah untuk langsung terhubung.
              </p>
              <a
                href="https://wa.me/6289503896419?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20motor%20di%20Arifin%20Motor"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 bg-white text-green-700 font-bold rounded-xl hover:bg-green-50 shadow-lg shadow-green-700/20 transition-all duration-300 min-h-[44px]"
              >
                <MessageCircle className="w-5 h-5" />
                Chat Sekarang
              </a>
            </div>
          </div>

          {/* Map Embed */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">Lokasi Kami</h2>
              <p className="text-sm text-slate-500 mt-1">Kunjungi showroom kami langsung</p>
            </div>
            <div className="aspect-4/3 lg:aspect-auto lg:h-[calc(100%-5rem)]">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5433269243076!2d106.69400837609244!3d-6.191804060664862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f937da51f323%3A0xdb668cfbcbd8d65e!2sArifin%20motor%2099!5e0!3m2!1sid!2sid!4v1771249347594!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '300px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
