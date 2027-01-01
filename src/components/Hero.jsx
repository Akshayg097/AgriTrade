import tomatoes from "../assets/tomatoes.png";

export default function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
      {/* Text */}
      <div className="lg:col-span-7 flex flex-col gap-gutter-md">
        <span className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
          <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">verified</span>
          <span>Direct Farm-to-Buyer Marketplace</span>
        </span>

        <h1 className="font-headline text-headline-lg lg:text-display-lg text-on-surface">
          Sell Your Crops Directly. Buy Fresh From Farmers.
        </h1>

        <p className="font-body text-body-lg text-on-surface-muted">
          AgriTrade AI helps Indian farmers sell produce directly to buyers and check
          dated AI mandi price estimates and soil-based crop advice.
        </p>

        <div className="flex items-center gap-gutter-md flex-wrap pt-gutter-xs">
          <a href="#login" className="inline-flex items-center justify-center gap-gutter-sm min-h-14 px-gutter-xl py-3.5 rounded-md bg-gradient-to-r from-primary-soft to-primary text-on-primary font-label text-label-lg shadow-clay-btn hover:opacity-95">
            <span className="material-symbols-outlined" aria-hidden="true">login</span>
            <span>Get Started · Log In</span>
          </a>
          <a href="#marketplace" className="inline-flex items-center justify-center gap-gutter-sm min-h-14 px-gutter-lg py-3.5 rounded-md border border-outline-variant bg-surface-card text-on-surface font-label text-label-lg hover:bg-surface-muted">
            <span className="material-symbols-outlined text-primary" aria-hidden="true">storefront</span>
            <span>Browse Marketplace</span>
          </a>
        </div>
      </div>

      {/* Photo */}
      <div className="lg:col-span-5">
        <img
          src={tomatoes}
          alt="Fresh Nati Tomatoes harvested in Mandya"
          className="w-full h-80 object-cover rounded-lg border border-outline-variant"
        />
      </div>
    </section>
  );
}