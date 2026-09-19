import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { CircleMinus, Home, MapPin, Plus, Save, Trash2, X } from "lucide-react";

import Navbar from "../components/Navbar";
import {
  addProperty,
  deleteProperty,
  selectProperty,
  setPrimaryProperty,
} from "../features/serviceRequest/serviceRequestSlice";

function getPropertyAddress(property) {
  return property?.address || property?.addressLine1 || "Unavailable";
}

function Properties({ embedded = false }) {
  const dispatch = useDispatch();
  const request = useSelector((state) => state.serviceRequest);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [formData, setFormData] = useState({
    address: "",
    nickname: "",
    isPrimary: false,
  });
  const [error, setError] = useState("");
  const cancelDeleteRef = useRef(null);
  const lastDeleteButtonRef = useRef(null);

  const properties = request.properties || [];
  const selectedProperty =
    properties.find((property) => property.id === request.selectedPropertyId) ||
    properties.find((property) => property.isPrimary) ||
    properties[0];
  const latestBooking = request.bookings?.[request.bookings.length - 1];

  useEffect(() => {
    if (!deleteTarget) return undefined;

    cancelDeleteRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setDeleteTarget(null);
        lastDeleteButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [deleteTarget]);

  if (!request.customerAccountCreated) {
    return <Navigate to="/" replace />;
  }

  if (!request.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  function handleFormChange(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function handleAddProperty(event) {
    event.preventDefault();

    const address = formData.address.trim();

    if (!address) {
      setError("Enter a property address.");
      return;
    }

    dispatch(
      addProperty({
        address,
        addressLine1: address,
        nickname: formData.nickname.trim(),
        isPrimary: formData.isPrimary,
      })
    );
    setFormData({ address: "", nickname: "", isPrimary: false });
    setIsAddingProperty(false);
  }

  function handleConfirmDelete() {
    if (!deleteTarget || deleteTarget.isPrimary) return;

    dispatch(deleteProperty(deleteTarget.id));
    setDeleteTarget(null);
  }

  function renderDetailValue(label, value) {
    return (
      <div className="property-detail-row" key={label}>
        <dt>{label}</dt>
        <dd>{value || "Unavailable"}</dd>
      </div>
    );
  }

  const content = (
    <section
      className={
        embedded
          ? "dashboard-route-content properties-page"
          : "mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 properties-page"
      }
    >
      <section className="dashboard-panel">
        <div className="properties-header">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-green-50 text-green-700">
            <MapPin size={22} />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-green-700">
              Properties
            </p>
            <h1>My Properties</h1>
          </div>
        </div>

        <div className="properties-grid">
          {properties.map((property) => {
            const isSelected = selectedProperty?.id === property.id;

            return (
              <div
                key={property.id}
                className={`property-card-shell${isSelected ? " is-selected" : ""}`}
              >
                {!property.isPrimary && (
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(property)}
                    className="property-card-remove"
                    aria-label={`Remove ${getPropertyAddress(property)}`}
                  >
                    <CircleMinus size={20} aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => dispatch(selectProperty(property.id))}
                  className="property-card"
                  aria-pressed={isSelected}
                >
                  <Home size={34} aria-hidden="true" />
                  <span className="property-card-address">
                    {getPropertyAddress(property)}
                  </span>
                  {property.nickname && (
                    <span className="property-card-nickname">
                      {property.nickname}
                    </span>
                  )}
                  {property.isPrimary && (
                    <span className="property-card-badge">Primary</span>
                  )}
                </button>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setIsAddingProperty(true);
              setError("");
            }}
            className="property-card property-card-add"
          >
            <Plus size={36} aria-hidden="true" />
            <span>Add a New Property</span>
          </button>
        </div>

        {isAddingProperty && (
          <form
            onSubmit={handleAddProperty}
            className="readable-form property-form"
          >
            <div className="property-form-header">
              <h2>Add a New Property</h2>
              <button
                type="button"
                onClick={() => setIsAddingProperty(false)}
                aria-label="Close add property form"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <label>
              <span>Property address</span>
              <input
                type="text"
                value={formData.address}
                onChange={(event) => handleFormChange("address", event.target.value)}
                placeholder="456 Oak Avenue, Austin, TX 78702"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "property-address-error" : undefined}
              />
            </label>

            <label>
              <span>Nickname optional</span>
              <input
                type="text"
                value={formData.nickname}
                onChange={(event) => handleFormChange("nickname", event.target.value)}
                placeholder="Side yard, rental, parents"
              />
            </label>

            <label className="property-checkbox">
              <input
                type="checkbox"
                checked={formData.isPrimary}
                onChange={(event) =>
                  handleFormChange("isPrimary", event.target.checked)
                }
              />
              <span>Make this my primary property</span>
            </label>

            {error && (
              <p id="property-address-error" className="form-error">
                {error}
              </p>
            )}

            <button type="submit" className="property-primary-action">
              <Save size={18} aria-hidden="true" />
              Save property
            </button>
          </form>
        )}

        {selectedProperty ? (
          <section className="property-details-panel" aria-live="polite">
            <div>
              <p className="text-xs font-black uppercase tracking-wide text-green-700">
                Selected property
              </p>
              <h2>{selectedProperty.nickname || getPropertyAddress(selectedProperty)}</h2>
            </div>

            <dl className="property-detail-grid">
              {renderDetailValue("Full address", getPropertyAddress(selectedProperty))}
              {renderDetailValue(
                "Primary property",
                selectedProperty.isPrimary ? "Yes" : "No"
              )}
              {renderDetailValue(
                "Professional",
                request.selectedPro?.name || latestBooking?.provider?.name
              )}
              {renderDetailValue(
                "Current service cost",
                latestBooking?.price
                  ? `$${latestBooking.price}`
                  : request.selectedPro?.price
              )}
              {renderDetailValue(
                "Service frequency",
                request.serviceFrequency || selectedProperty.serviceFrequency
              )}
              {renderDetailValue(
                "Next service date",
                latestBooking?.serviceDate || request.selectedDate
              )}
              {renderDetailValue(
                "Services selected",
                request.services?.length ? request.services.join(", ") : ""
              )}
              {renderDetailValue(
                "Booking status",
                request.bookingConfirmed ? "Confirmed" : "Unavailable"
              )}
            </dl>

            <div className="property-detail-actions">
              {!selectedProperty.isPrimary && (
                <button
                  type="button"
                  onClick={() => dispatch(setPrimaryProperty(selectedProperty.id))}
                  className="property-secondary-action"
                >
                  Make Primary
                </button>
              )}
              <button type="button" className="property-secondary-action">
                Edit Property
              </button>
              {!selectedProperty.isPrimary && (
                <button
                  ref={lastDeleteButtonRef}
                  type="button"
                  onClick={() => setDeleteTarget(selectedProperty)}
                  className="property-delete-action"
                >
                  <Trash2 size={18} aria-hidden="true" />
                  Remove Property
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="property-empty-state">
            <Home size={32} aria-hidden="true" />
            <p>Add a property to see service details here.</p>
          </section>
        )}
      </section>

      {deleteTarget && (
        <div className="delete-dialog-backdrop" role="presentation">
          <section
            className="delete-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-property-title"
            aria-describedby="delete-property-description"
          >
            <h2 id="delete-property-title">
              Remove this property?
            </h2>
            <p id="delete-property-description">
              This will remove the property from your MowMatch account.
              <strong>{getPropertyAddress(deleteTarget)}</strong>
            </p>
            {request.bookingConfirmed && (
              <p className="delete-dialog-warning">
                Booking history will be preserved as historical data, but this
                property will be removed from your saved property list.
              </p>
            )}
            <div className="delete-dialog-actions">
              <button
                ref={cancelDeleteRef}
                type="button"
                onClick={() => {
                  setDeleteTarget(null);
                  lastDeleteButtonRef.current?.focus();
                }}
                className="property-secondary-action"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="property-confirm-delete-action"
              >
                Remove Property
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );

  if (embedded) {
    return content;
  }

  return (
    <main className="min-h-screen bg-[#fff8e7] text-green-950">
      <Navbar />
      {content}
    </main>
  );
}

export default Properties;
