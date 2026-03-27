'use client';

export function OrderOnlineSection() {
  return (
    <div className="bg-gray-900 rounded-xl p-8 border border-gray-700">
      <h4 className="text-white font-bold mb-6 text-lg">Food Delivery Partners</h4>
      <p className="text-gray-300 text-sm mb-6">
        Order your favorite Indo-Chinese dishes from the comfort of your home on our active delivery channels.
      </p>
      <div className="flex flex-wrap gap-6 items-center">
        <a
          href="https://www.zomato.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition"
          title="Order on Zomato"
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/zomato-b5ev5n2A76qcMYwXtIa5Xj0nQJHp4J.webp"
            alt="Zomato"
            className="h-12 w-auto"
          />
        </a>
        
        <a
          href="https://www.swiggy.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition"
          title="Order on Swiggy"
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/swiggy-HRwXdbOVxJbLC2WhSVUf3loEFfbvkd.webp"
            alt="Swiggy"
            className="h-12 w-auto"
          />
        </a>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:opacity-80 transition"
          title="Order on WhatsApp"
        >
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/whatsapp-icon-Lbceh8rEHneRfnDx9VOHWGIBYy3S0X.png"
            alt="WhatsApp"
            className="h-12 w-auto"
          />
        </a>
      </div>
    </div>
  );
}
