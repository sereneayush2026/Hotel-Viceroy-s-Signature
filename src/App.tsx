function App() {
  return (
    <div className="min-h-screen bg-black text-white">
     
       <div className="flex items-center gap-3">
  <h1 className="text-2xl font-bold text-yellow-500">
  Viceroy's Signature
</h1>
</div>
<nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 bg-black/50 backdrop-blur-md border-b border-yellow-500/20">
        <div className="flex item-centre gap-8">
          <a href="#home" className="hover:text-yellow-500 transition duration-300"> Home</a>
          <a href="#rooms"className="hover:text-yellow-500 transition duration-300">Rooms</a>
          <a href="#amenities"className="hover:text-yellow-500 transition duration-300">Amenities</a>
         <a href="#gallery" className="hover:text-yellow-500 transition duration-300">Gallery</a>
<a href="#contact" className="hover:text-yellow-500 transition duration-300">
  Contact
</a>
</div>
</nav>




    <section
className="pt-32 flex flex-col items-center justify-center text-center min-h-[85vh] px-6 bg-cover bg-center relative"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
  }}
>
  <div className="absolute inset-0 bg-black/70"></div>

<div className="relative z-10">
  <img
  src="/logo.png"
  alt="Viceroy's Signature"
  className="h-40 md:h-56 w-auto mx-auto mb-6"
 />
        <p className="text-yellow-500 uppercase tracking-[6px] mb-4">
          Luxury • Comfort • Elegance
        </p>

        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          Hotel Viceroy's Signature
        </h1>

        <p className="max-w-3xl text-gray-300 text-lg mb-8">
          Experience premium hospitality, elegant accommodations,
          world-class service, and unforgettable comfort designed
          for both business and leisure travelers.
        </p>

        <div className="flex gap-4">
         <a
  href="https://wa.me/919876543210"
  target="_blank"
  rel="noopener noreferrer"
  className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-[0_0_50px_rgba(234,179,8,1)] hover:scale-110"
>
  Book Now
</a>
<a
  href="#rooms"
  className="border border-yellow-500 text-white px-8 py-3 rounded-lg transition-all duration-300 hover:bg-yellow-500 hover:text-black hover:shadow-[0_0_50px_rgba(234,179,8,1)] hover:scale-110"
>
  Explore Rooms
</a>
        
        </div>

      </div>
      </section>
      <section id="rooms" className="py-20 px-8 bg-zinc-950">
  <div className="text-center mb-12">
    <p className="text-yellow-500 uppercase tracking-[4px]">
      Accommodation
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Luxury Rooms & Suites
    </h2>

    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
      Choose from our carefully designed rooms and suites that
      combine elegance, comfort, and modern amenities.
    </p>
  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
    <div className="bg-black rounded-xl overflow-hidden border border-yellow-500/20">
      <img
        src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
        alt="Deluxe Room"
        className="h-60 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-bold">Deluxe Room</h3>
        <p className="text-gray-400 mt-2">Elegant comfort for business and leisure travelers.</p>
      </div>
    </div>

    <div className="bg-black rounded-xl overflow-hidden border border-yellow-500/20">
      <img
        src="https://images.unsplash.com/photo-1566665797739-1674de7a421a"
        alt="Executive Room"
        className="h-60 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-bold">Executive Room</h3>
        <p className="text-gray-400 mt-2">Premium interiors with enhanced luxury features.</p>
      </div>
    </div>

    <div className="bg-black rounded-xl overflow-hidden border border-yellow-500/20">
      <img
        src="https://images.unsplash.com/photo-1590490360182-c33d57733427"
        alt="Family Suite"
        className="h-60 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-bold">Family Suite</h3>
        <p className="text-gray-400 mt-2">Spacious accommodation designed for families.</p>
      </div>
    </div>

    <div className="bg-black rounded-xl overflow-hidden border border-yellow-500/20">
      <img
        src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
        alt="Presidential Suite"
        className="h-60 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="text-xl font-bold">Presidential Suite</h3>
        <p className="text-gray-400 mt-2">The ultimate luxury experience with premium amenities.</p>
      </div>
    </div>
  </div>
</section>
<section id="amenities" className="py-20 px-8 bg-black">
  <div className="text-center mb-12">
    <p className="text-yellow-500 uppercase tracking-[4px]">
      Luxury Facilities
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Hotel Amenities
    </h2>

    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
      Experience world-class facilities designed to make your stay
      comfortable, relaxing, and memorable.
    </p>
  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    
    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20 transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-3">🏊 Swimming Pool</h3>
      <p className="text-gray-400">
        Relax and unwind in our luxurious swimming pool.
      </p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20 transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-3">🍽 Fine Dining</h3>
      <p className="text-gray-400">
        Enjoy gourmet cuisine prepared by expert chefs.
      </p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20 transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-3">📶 Free Wi-Fi</h3>
      <p className="text-gray-400">
        High-speed internet access throughout the hotel.
      </p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20 transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-3">🚗 Free Parking</h3>
      <p className="text-gray-400">
        Secure parking space available for all guests.
      </p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20 transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-3">🏋️ Fitness Center</h3>
      <p className="text-gray-400">
        Stay active with our modern gym facilities.
      </p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20 transition-all duration-300 hover:border-yellow-500 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-2">
      <h3 className="text-2xl font-bold mb-3">🛎 24/7 Room Service</h3>
      <p className="text-gray-400">
        Dedicated hospitality available around the clock.
      </p>
    </div>

  </div>
</section>
<section id="gallery" className="py-20 px-8 bg-zinc-950">
  <div className="text-center mb-12">
    <p className="text-yellow-500 uppercase tracking-[4px]">
      Gallery
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Explore Our Hotel
    </h2>

    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
      Discover the elegance, comfort, and luxury that make
      Hotel Viceroy's Signature a memorable destination.
    </p>
  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

    <div className="overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
        alt="Hotel Exterior"
        className="w-full h-72 object-cover transition duration-500 hover:scale-110"
      />
    </div>

    <div className="overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
        alt="Luxury Room"
        className="w-full h-72 object-cover transition duration-500 hover:scale-110"
      />
    </div>

    <div className="overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        alt="Reception"
        className="w-full h-72 object-cover transition duration-500 hover:scale-110"
      />
    </div>

    <div className="overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0"
        alt="Restaurant"
        className="w-full h-72 object-cover transition duration-500 hover:scale-110"
      />
    </div>

    <div className="overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1571896349842-33c89424de2d"
        alt="Swimming Pool"
        className="w-full h-72 object-cover transition duration-500 hover:scale-110"
      />
    </div>

    <div className="overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd"
        alt="Banquet Hall"
        className="w-full h-72 object-cover transition duration-500 hover:scale-110"
      />
    </div>

  </div>
</section>
    <section id="contact" className="py-20 px-8 bg-black">
  <div className="text-center mb-12">
    <p className="text-yellow-500 uppercase tracking-[4px]">
      Contact Us
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Book Your Stay
    </h2>

    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
      Our team is available 24/7 to assist you with reservations,
      events, and special requests.
    </p>
  </div>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20">
      <h3 className="text-2xl font-bold mb-4">📞 Call Us</h3>
      <p className="text-gray-400">+91 62320692514</p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20">
      <h3 className="text-2xl font-bold mb-4">📍 Address</h3>
      <p className="text-gray-400">
        Main Road, Kareli, Madhya Pradesh
      </p>
    </div>

    <div className="bg-zinc-900 p-8 rounded-xl border border-yellow-500/20">
      <h3 className="text-2xl font-bold mb-4">✉ Email</h3>
      <p className="text-gray-400">
        reservations@viceroysignature.com
      </p>
    </div>

  </div>

  <div className="flex justify-center gap-4 mt-12">
    <button className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:shadow-[0_0_50px_rgba(234,179,8,1)] transition-all duration-300">
      Book on WhatsApp
    </button>

    <button className="border border-yellow-500 px-8 py-3 rounded-lg hover:bg-yellow-500 hover:text-black transition-all duration-300">
      Call Now
    </button>
  </div>
</section>
<footer className="bg-zinc-950 border-t border-yellow-500/20 py-12 px-8">
  <div className="grid md:grid-cols-3 gap-8">

    <div>
      <h3 className="text-2xl font-bold text-yellow-500 mb-4">
        Viceroy's Signature
      </h3>
      <p className="text-gray-400">
        Experience luxury, comfort, and exceptional hospitality in every stay.
      </p>
    </div>

    <div>
      <h3 className="text-xl font-bold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-400">
        <li>Home</li>
        <li>Rooms</li>
        <li>Amenities</li>
        <li>Gallery</li>
        <li>Contact</li>
      </ul>
    </div>

    <div>
      <h3 className="text-xl font-bold mb-4">Contact</h3>
      <p className="text-gray-400">📞 +91 98765 43210</p>
      <p className="text-gray-400">✉ reservations@viceroysignature.com</p>
      <p className="text-gray-400">📍 Kareli, Madhya Pradesh</p>
    </div>

  </div>
<div className="text-center text-gray-500 mt-10 border-t border-yellow-500/10 pt-6">
  © 2026 Hotel Viceroy's Signature. All Rights Reserved.
</div>

<a
  href="https://wa.me/916232092514"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 z-50"
>
  💬 WhatsApp
</a>
 
</footer>
    </div>
  );
}

export default App;