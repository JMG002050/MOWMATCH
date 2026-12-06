import { Link } from "react-router-dom";

const footerLinkClass =
  "group relative inline-block cursor-pointer transition hover:text-white";

const underlineClass =
  "absolute -bottom-1 left-0 h-[2px] w-0 bg-yellow-300 transition-all duration-300 group-hover:w-full";

const companyLinks = [
  ["About", "/"],
  ["How It Works", "/#how"],
  ["Services", "/#services"],
  ["Why MowMatch", "/#why"],
];

const proLinks = [
  ["Become a Pro", "/become-a-pro"],
  ["Pro Login", "/become-a-pro"],
  ["Service Areas", "/#services"],
  ["Pricing", "/#hero"],
];

const supportLinks = [
  ["Help Center", "/"],
  ["Contact", "/"],
  ["Terms", "/"],
  ["Privacy", "/"],
];

export default function Footer() {
  function handleQuoteClick() {
    window.dispatchEvent(new Event("highlight-quote-form"));
  }

  function renderFooterLinks(links) {
    return links.map(([label, to]) => (
      <li key={label}>
        <Link
          to={to}
          onClick={to === "/#hero" ? handleQuoteClick : undefined}
          className={footerLinkClass}
        >
          {label}
          <span className={underlineClass} />
        </Link>
      </li>
    ));
  }

  return (
    <footer className="bg-green-950 px-6 py-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <h2 className="text-3xl font-black">MowMatch</h2>

          <p className="mt-4 max-w-sm text-base font-medium leading-7 text-on-dark-muted">
            Get matched with trusted local lawn care pros in minutes.
          </p>

          <Link
            to="/#hero"
            onClick={handleQuoteClick}
            className="mt-6 inline-block rounded-xl bg-yellow-300 px-6 py-3 font-black text-green-950 transition hover:bg-yellow-200"
          >
            See My Prices
          </Link>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">Company</h3>
          <ul className="space-y-3 text-sm font-semibold text-on-dark-muted">
            {renderFooterLinks(companyLinks)}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">For Pros</h3>
          <ul className="space-y-3 text-sm font-semibold text-on-dark-muted">
            {renderFooterLinks(proLinks)}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-black text-white">Support</h3>
          <ul className="space-y-3 text-sm font-semibold text-on-dark-muted">
            {renderFooterLinks(supportLinks)}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-sm font-medium text-on-dark-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 MowMatch. All rights reserved.</p>
        <p>Made for easier lawn care.</p>
      </div>
    </footer>
  );
}
