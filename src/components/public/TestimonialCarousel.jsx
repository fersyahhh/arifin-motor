import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Fei Kreket',
    rating: 5,
    message: 'Udah 2x beli motor disini.Vespa iget 2018 150cc Merah Km 8rb sama PCX 160 Abs 2021 Km 3rb. Aseli Motornya cakep2 dan msh dipake sampe sekarang. Yg punya ramah bgt sampe dibeliin rokok sama kopi. Harga paling murah dibanding yang lain. Jadi langganan beli motor disini',
  },
  {
    id: 2,
    name: 'Slamet Mualiv',
    rating: 5,
    message: 'Motor sekend berkualitas, pilihan ya banyak ada ada garansi ya juga, rekomendasi yg mau kredit tau cash bisa ke sini',
  },
  {
    id: 3,
    name: 'Reno Moreno',
    rating: 5,
    message: 'Kualitas super beli motor disini..motor mulus ...mesin cakep, surat terjamin  ..jaminan mutu deh ..yuk mampir yang lainnya ke Arifin Motor 99',
  },
  {
    id: 4,
    name: 'Doray Alfedro',
    rating: 5,
    message: 'Proses kredit nya cepat dan mudah. Motor nya Berkualitas, pelayanan nya cukup ramah. Terima kasih dan sukses selalu',
  },
  {
    id: 5,
    name: 'Irwan',
    rating: 5,
    message: 'Harga dan Kualitas Motornya ok Saya 2x beli motor disini gak ngecewain...',
  },
  {
    id: 6,
    name: 'Muhammad Irdam Ardiansyah',
    rating: 5,
    message: 'Pelayanannya baik, yang punyanya juga humble, dan mau bantu mencari unit sesuai keinginan konsumen',
  },
];

function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handlePrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const handleButtonClick = (e, callback) => {
    e.preventDefault();
    e.stopPropagation();
    callback();
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused]);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`w-5 h-5 ${
          index < rating
            ? 'text-yellow-400 fill-yellow-400'
            : 'text-gray-300 fill-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Apa Kata Pelanggan Kami?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kepuasan pelanggan adalah prioritas kami. Lihat testimoni dari pelanggan yang telah mempercayai ArifinMotor99.
            </p>
          </motion.div>
        </div>

        {/* Testimonial Carousel */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="relative min-h-[400px] sm:min-h-[350px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="w-full absolute inset-0"
              >
                {/* Testimonial Card */}
                <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 p-8 sm:p-10 relative select-text">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6 text-blue-100 pointer-events-none">
                    <Quote className="w-16 h-16 sm:w-20 sm:h-20" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Name and Rating Section */}
                    <div className="mb-6">
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                        {testimonials[currentIndex].name}
                      </h3>
                      {/* Star Rating */}
                      <div className="flex gap-1 pointer-events-none">
                        {renderStars(testimonials[currentIndex].rating)}
                      </div>
                    </div>

                    {/* Testimonial Message */}
                    <blockquote className="text-slate-700 text-base sm:text-lg leading-relaxed italic">
                      "{testimonials[currentIndex].message}"
                    </blockquote>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={(e) => handleButtonClick(e, handlePrevious)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-12 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button
            onClick={(e) => handleButtonClick(e, handleNext)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-12 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10 group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={(e) => handleButtonClick(e, () => handleDotClick(index))}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-8 h-3 bg-blue-600'
                    : 'w-3 h-3 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="text-center mt-4">
            <p className="text-sm text-slate-500">
              {currentIndex + 1} / {testimonials.length}
            </p>
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center items-center gap-6 sm:gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-green-100 text-green-600 p-2 rounded-full">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">5.0</p>
              <p className="text-xs text-slate-500">Rating</p>
            </div>
          </div>
          <div className="w-px h-12 bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">500+</p>
              <p className="text-xs text-slate-500">Pelanggan Puas</p>
            </div>
          </div>
          <div className="w-px h-12 bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-2 text-slate-600">
            <div className="bg-purple-100 text-purple-600 p-2 rounded-full">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">100%</p>
              <p className="text-xs text-slate-500">Terpercaya</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default TestimonialCarousel;
