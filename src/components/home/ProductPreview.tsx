import { motion } from "framer-motion";

export default function ProductPreview() {
  const categories = [
    {
      id: "pulses",
      title: "Pulses",
      image: "https://thumbs.dreamstime.com/b/arranged-white-bowls-uncooked-pulses-grains-seeds-w-wood-above-95734816.jpg?w=992",
    },
    {
      id: "spices",
      title: "Spices",
      image: "https://images.unsplash.com/photo-1716816211590-c15a328a5ff0?q=80&w=2023&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <section id="products" className="py-24 bg-neutral-light border-y border-neutral-dark/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Heading */}
        <div className="mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-primary-dark uppercase">
            Our Export-Quality Products
          </h2>
          <div className="h-0.5 w-16 bg-accent mx-auto mt-4"></div>
        </div>

        {/* 2 Premium Category Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
              className="relative rounded-2xl overflow-hidden group h-[300px] sm:h-[400px] lg:h-[450px] shadow-lg flex items-center justify-center cursor-pointer"
            >
              {/* Full-Cover Background Image */}
              <img
                src={cat.image}
                alt={`Empire Group Sourcing Category ${cat.title}`}
                className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105 absolute inset-0"
              />
              
              {/* Subtle Dark Overlay */}
              <div className="absolute inset-0 bg-black/45 group-hover:bg-black/55 transition-colors duration-500 z-0"></div>

              {/* Centered Category Name */}
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-[0.15em] uppercase z-10 select-none group-hover:text-accent transition-colors duration-300">
                {cat.title}
              </h3>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
