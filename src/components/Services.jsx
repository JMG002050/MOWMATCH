import { MARKETING_SERVICE_OPTIONS } from "../data/services";

function Services() {
  return (
    <section id="services" className="bg-gradient-to-r from-green-900 via-green-800 to-green-800 px-4 py-14 sm:px-5 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-green-100">
            Services
          </p>

          <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl md:text-5xl">
            Lawn care for every season
          </h2>

          <p className="text-on-dark-muted mx-auto mt-4 max-w-2xl text-base font-medium leading-7 sm:text-lg sm:leading-8">
            From weekly mowing to seasonal cleanups, MowMatch helps you find the
            right local pro for the job.
          </p>
        </div>

<div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
  {MARKETING_SERVICE_OPTIONS.map((service) => (
    <article
      key={service.title}
      className="group rounded-2xl border border-green-100 bg-white p-2 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-3"
    >
      <div className="mx-auto mb-1 flex aspect-square w-full max-w-[260px] items-center justify-center sm:mb-2">
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="text-sm font-black leading-tight text-green-950">
        {service.title}
      </h3>
    </article>
  ))}
</div>
      </div>
    </section>
  );
}

export default Services;
