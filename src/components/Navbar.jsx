import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import logo from "../assets/menu-chicken.png";
import { signOutCustomer } from "../features/serviceRequest/serviceRequestSlice";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const request = useSelector((state) => state.serviceRequest);

  const hasPortal = request.isAuthenticated && request.customerAccountCreated;
  const firstName = request.fullName?.trim().split(" ")[0] || "Account";

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function closeOpenMenu() {
      setIsMenuOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeOpenMenu();
      }
    }

    function handleMouseDown(event) {
      if (
        menuRef.current?.contains(event.target) ||
        menuButtonRef.current?.contains(event.target)
      ) {
        return;
      }

      closeOpenMenu();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleSignOut() {
    dispatch(signOutCustomer());
    closeMenu();
    navigate("/", { replace: true });
  }

  function highlightHeroForm() {
    const heroSection = document.getElementById("hero");
    const addressInput = document.getElementById("hero-address-input");

    if (heroSection) {
      heroSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setTimeout(() => {
      window.dispatchEvent(new Event("highlight-quote-form"));

      if (addressInput) {
        addressInput.focus();
      }
    }, 400);
  }

  function handleSeePricesClick() {
    closeMenu();

    if (location.pathname === "/") {
      highlightHeroForm();
      return;
    }

    navigate("/#hero");
  }

  const publicLinks = [
    { label: "How it works", to: "/#how" },
    { label: "Services", to: "/#services" },
    { label: "Why MowMatch", to: "/#why" },
  ];

  const mobilePublicLinks = [
    { label: "How It Works", to: "/#how" },
    { label: "Services", to: "/#services" },
    { label: "Why MowMatch", to: "/#why" },
  ];

  const accountLinks = [
    {
      label: "Dashboard",
      to: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "My Pro",
      to: "/dashboard/my-pro",
      icon: ShieldCheck,
    },
    {
      label: "My Schedule",
      to: "/dashboard/schedule",
      icon: CalendarDays,
    },
    {
      label: "Properties",
      to: "/dashboard/properties",
      icon: Home,
    },
    {
      label: "Payment",
      to: "/dashboard/payment",
      icon: CreditCard,
    },
    {
      label: "My Account",
      to: "/dashboard/account",
      icon: User,
    },
  ];

  const mobileAccountLinks = accountLinks.filter((link) =>
    ["Dashboard", "My Pro", "My Schedule", "Properties", "Payment", "My Account"].includes(
      link.label
    )
  );

  function isLinkActive(to) {
    if (to === "/dashboard") {
      return location.pathname === "/dashboard" && !location.hash;
    }

    if (to.includes("#")) {
      const [pathname, hash] = to.split("#");
      return location.pathname === pathname && location.hash === `#${hash}`;
    }

    return location.pathname === to;
  }

  function getMobileAccountLinkClass(to) {
    return `flex items-center gap-4 rounded-2xl px-4 py-4 text-lg font-black transition ${
      isLinkActive(to)
        ? "bg-white text-green-950 ring-1 ring-white"
        : "text-white/85 hover:bg-white hover:text-green-950"
    }`;
  }

  function getMobilePublicLinkClass(to) {
    return `block rounded-2xl px-4 py-4 text-lg font-black transition ${
      isLinkActive(to)
        ? "bg-white text-green-950 ring-1 ring-white"
        : "text-white/85 hover:bg-white hover:text-green-950"
    }`;
  }

  function renderAuthenticatedUserButton() {
    return (
      <Link
        to="/dashboard/account"
        onClick={closeMenu}
        className="authenticated-user-button"
        aria-label={`Open ${firstName}'s account`}
      >
        <User size={19} aria-hidden="true" />
        <span>{firstName}</span>
      </Link>
    );
  }

  return (
    <header className={`site-header ${hasPortal ? "site-header-authenticated" : "site-header-public"} sticky top-0 z-50 border-b border-green-100 bg-[#fffdf1]/95 backdrop-blur-md`}>
      <nav className="site-nav mx-auto flex max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={closeMenu}
          className="brand-link flex items-center gap-2"
        >
          <img
            src={logo}
            alt="MowMatch"
            className="brand-logo h-12 w-12 object-contain"
          />

          <span className="brand-wordmark text-xl font-black tracking-tight text-green-950">
            MowMatch
          </span>
        </Link>

        <div className="navbar-right-controls">
          {!hasPortal && (
            <div className="desktop-nav items-center gap-7">
              {publicLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={closeMenu}
                  className={`nav-link text-base font-black transition ${
                    isLinkActive(link.to)
                      ? "nav-link-active text-green-700"
                      : "text-green-900 hover:text-green-700"
                  }`}
                  aria-current={isLinkActive(link.to) ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {hasPortal ? (
            <div className="authenticated-actions">
              {renderAuthenticatedUserButton()}
            </div>
          ) : (
            <div className="desktop-actions relative items-center gap-3">
              <button
                type="button"
                onClick={handleSeePricesClick}
                className="nav-button rounded-full border border-yellow-300 bg-yellow-300 px-5 py-2.5 text-base font-black text-green-950 shadow-sm transition hover:border-yellow-200 hover:bg-yellow-200"
              >
                See Prices
              </button>

              <Link
                to="/login"
                onClick={closeMenu}
                className="nav-button rounded-full border border-green-700 bg-green-700 px-5 py-2.5 text-base font-black text-white shadow-sm transition hover:border-green-900 hover:bg-green-900"
              >
                Log in
              </Link>

              <Link
                to="/become-a-pro"
                onClick={closeMenu}
                className="nav-button rounded-full border border-green-200 bg-white px-5 py-2.5 text-base font-black text-green-800 transition hover:border-green-700 hover:bg-green-700 hover:text-white"
              >
                Become a Pro
              </Link>
            </div>
          )}

          {!hasPortal && (
            <div className="tablet-actions min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={handleSeePricesClick}
                className="tablet-cta nav-button rounded-full border border-yellow-300 bg-yellow-300 px-4 py-2.5 text-sm font-black text-green-950 shadow-sm transition hover:border-yellow-200 hover:bg-yellow-200"
              >
                See Prices
              </button>

              <Link
                to="/login"
                onClick={closeMenu}
                className="tablet-pill nav-button rounded-full border border-green-700 bg-green-700 px-4 py-2.5 text-sm font-black text-white shadow-sm transition hover:border-green-900 hover:bg-green-900"
              >
                Log in
              </Link>
            </div>
          )}

          <div className="mobile-actions items-center gap-2">
            {!hasPortal && (
              <div className="public-mobile-quick-actions">
                <button
                  type="button"
                  onClick={handleSeePricesClick}
                  className="public-mobile-quick-button public-mobile-quick-primary"
                >
                  See Prices
                </button>

                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="public-mobile-quick-button"
                >
                  Log In
                </Link>
              </div>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsMenuOpen((current) => !current)}
              className="grid h-11 w-11 place-items-center rounded-full bg-green-700 text-white shadow-sm transition hover:bg-green-900"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className="mobile-menu-backdrop fixed inset-x-0 bottom-0 z-40 bg-green-950/40"
          onClick={closeMenu}
        >
          <div
            id="mobile-nav-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="MowMatch navigation"
            onClick={(event) => event.stopPropagation()}
            className="mobile-menu-panel ml-auto w-[86%] max-w-sm overflow-y-auto bg-green-950 text-white shadow-2xl"
          >
            <div className="border-b border-white/10 p-5">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-green-200">
                {hasPortal ? "MowMatch account" : "Menu"}
              </p>

              <h2 className="mt-2 text-2xl font-black">
                {hasPortal ? firstName : "Find trusted lawn pros"}
              </h2>

              {hasPortal && (
                <p className="mt-2 text-sm font-semibold leading-6 text-white/65">
                  {request.email || request.phone || "Signed in"}
                </p>
              )}
            </div>

            <div className="p-4">
              <div className="space-y-2">
                {hasPortal ? (
                  <>
                    {mobileAccountLinks.map((link) => {
                      const Icon = link.icon;

                      return (
                        <Link
                          key={link.label}
                          to={link.to}
                          onClick={closeMenu}
                          className={getMobileAccountLinkClass(link.to)}
                          aria-current={
                            isLinkActive(link.to) ? "page" : undefined
                          }
                        >
                          <Icon size={24} aria-hidden="true" />
                          {link.label === "My Pro"
                            ? "My Pro"
                            : link.label === "My Schedule"
                            ? "Schedule"
                            : link.label === "My Account"
                              ? "Account"
                              : link.label}
                        </Link>
                      );
                    })}

                    <div className="my-4 border-t border-white/10" />

                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="mt-4 flex w-full items-center gap-4 rounded-2xl px-4 py-4 text-lg font-black text-orange-200 transition hover:bg-white hover:text-green-950"
                    >
                      <LogOut size={24} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleSeePricesClick}
                      className="flex min-h-12 w-full items-center justify-center rounded-2xl border border-yellow-300 bg-yellow-300 px-5 py-4 text-center text-lg font-black text-green-950 shadow-sm transition hover:border-yellow-200 hover:bg-yellow-200"
                    >
                      See Prices
                    </button>

                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="flex min-h-12 w-full items-center justify-center rounded-2xl border border-green-600 bg-green-600 px-5 py-4 text-center text-lg font-black text-white shadow-sm transition hover:border-green-500 hover:bg-green-500"
                    >
                      Log in
                    </Link>

                    <Link
                      to="/become-a-pro"
                      onClick={closeMenu}
                      className="flex min-h-12 w-full items-center justify-center rounded-2xl border border-green-300/70 px-5 py-4 text-center text-lg font-black text-white transition hover:bg-white hover:text-green-950"
                    >
                      Become a Pro
                    </Link>

                    <div className="my-4 border-t border-white/10" />

                    {mobilePublicLinks.map((link) => (
                      <Link
                        key={link.label}
                        to={link.to}
                        onClick={closeMenu}
                        className={getMobilePublicLinkClass(link.to)}
                        aria-current={
                          isLinkActive(link.to) ? "page" : undefined
                        }
                      >
                        {link.label}
                      </Link>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
