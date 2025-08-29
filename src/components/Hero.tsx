import heroImage from "@/assets/hero-village.jpg";

const Hero = () => {
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-primary/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
          Gram Panchayat Phulera
        </h1>
        <p className="text-2xl md:text-3xl mb-6 drop-shadow-md">
          ग्राम पंचायत फुलेरा
        </p>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
          Committed to rural development, cleanliness, and digital empowerment.
          Serving our community with dedication and transparency.
        </p>
      </div>
    </section>
  );
};

export default Hero;
