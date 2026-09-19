import { createSlice } from "@reduxjs/toolkit";
import {
  isVerificationExpired,
  MOCK_VERIFICATION_CODE,
} from "../../utils/mockPhoneVerification";

function generateStableId(prefix) {
  if (globalThis.crypto?.randomUUID) {
    return globalThis.crypto.randomUUID();
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getPropertyAddress(property) {
  if (typeof property === "string") return property;

  return (
    property?.address ||
    [property?.addressLine1, property?.addressLine2, property?.city, property?.state, property?.postalCode]
      .filter(Boolean)
      .join(", ")
  );
}

function normalizeProperty(property, index = 0, primaryAddress = "") {
  const address = getPropertyAddress(property)?.trim();

  if (!address) return null;

  if (typeof property === "object" && property?.id) {
    return {
      id: property.id,
      address,
      addressLine1: property.addressLine1 || address,
      addressLine2: property.addressLine2 || "",
      city: property.city || "",
      state: property.state || "",
      postalCode: property.postalCode || "",
      nickname: property.nickname || "",
      isPrimary: Boolean(property.isPrimary),
      assignedProId: property.assignedProId || null,
      servicePrice: property.servicePrice || 0,
      serviceFrequency: property.serviceFrequency || "",
      nextServiceDate: property.nextServiceDate || "",
      bookingStatus: property.bookingStatus || "",
      services: Array.isArray(property.services) ? property.services : [],
    };
  }

  return {
    id: generateStableId("property"),
    address,
    addressLine1: address,
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
    nickname: "",
    isPrimary:
      address.toLowerCase() === String(primaryAddress || "").toLowerCase() ||
      (!primaryAddress && index === 0),
    assignedProId: null,
    servicePrice: 0,
    serviceFrequency: "",
    nextServiceDate: "",
    bookingStatus: "",
    services: [],
  };
}

function normalizeProperties(properties, primaryAddress = "") {
  const safeProperties = [];

  if (Array.isArray(properties)) {
    properties.forEach((property, index) => {
      const safeProperty = normalizeProperty(property, index, primaryAddress);

      if (
        safeProperty &&
        !safeProperties.some(
          (savedProperty) =>
            savedProperty.address.toLowerCase() === safeProperty.address.toLowerCase()
        )
      ) {
        safeProperties.push(safeProperty);
      }
    });
  }

  if (
    primaryAddress &&
    !safeProperties.some(
      (property) => property.address.toLowerCase() === primaryAddress.toLowerCase()
    )
  ) {
    const primaryProperty = normalizeProperty(primaryAddress, 0, primaryAddress);
    if (primaryProperty) safeProperties.unshift(primaryProperty);
  }

  const primaryIndex = safeProperties.findIndex((property) => property.isPrimary);

  if (safeProperties.length > 0) {
    safeProperties.forEach((property, index) => {
      property.isPrimary =
        primaryIndex >= 0 ? index === primaryIndex : index === 0;
    });
  }

  return safeProperties;
}

function addUniqueProperty(properties, property, options = {}) {
  const safeProperty = normalizeProperty(property, properties.length, options.primaryAddress);
  const newProperty = safeProperty?.address?.trim();

  if (!newProperty) return;

  const alreadyExists = properties.some(
    (savedProperty) =>
      getPropertyAddress(savedProperty).toLowerCase() === newProperty.toLowerCase()
  );

  if (!alreadyExists) {
    if (options.isPrimary) {
      properties.forEach((savedProperty) => {
        savedProperty.isPrimary = false;
      });
      safeProperty.isPrimary = true;
    }

    properties.push(safeProperty);
  }
}

function getLast4(value) {
  if (typeof value === "object" && value?.last4) {
    return String(value.last4).replace(/\D/g, "").slice(-4);
  }

  return String(value || "").replace(/\D/g, "").slice(-4);
}

function getCardBrand(value) {
  const digits = String(value || "").replace(/\D/g, "");

  if (digits.startsWith("4")) return "Visa";
  if (/^5[1-5]/.test(digits)) return "Mastercard";
  if (/^3[47]/.test(digits)) return "American Express";
  if (/^6/.test(digits)) return "Discover";

  return "Card";
}

function normalizePaymentMethod(method, fallbackBrand = "Card") {
  const last4 = getLast4(method);

  if (!last4) return null;

  return {
    brand:
      typeof method === "object" && method?.brand ? method.brand : fallbackBrand,
    last4,
  };
}

function normalizePaymentMethods(methods, selectedLast4) {
  const safeMethods = [];

  if (Array.isArray(methods)) {
    methods.forEach((method) => {
      const safeMethod = normalizePaymentMethod(method);

      if (
        safeMethod &&
        !safeMethods.some((savedMethod) => savedMethod.last4 === safeMethod.last4)
      ) {
        safeMethods.push(safeMethod);
      }
    });
  }

  if (
    selectedLast4 &&
    !safeMethods.some((savedMethod) => savedMethod.last4 === selectedLast4)
  ) {
    safeMethods.unshift({ brand: "Card", last4: selectedLast4 });
  }

  return safeMethods;
}

function parsePrice(value) {
  const price = Number(String(value || "").replace(/[^\d.]/g, ""));

  return Number.isFinite(price) ? price : 0;
}

function createEmptyPhoneVerification() {
  return {
    codeSent: false,
    isVerified: false,
    sentAt: null,
    error: null,
  };
}

function resetPhoneVerification(state) {
  state.phoneVerified = false;
  state.phoneVerification = createEmptyPhoneVerification();
}

const initialState = {
  address: "",
  fullName: "",
  phone: "",
  email: "",
  services: ["Lawn mowing"],
  selectedDate: "",
  serviceFrequency: "Just this time",
  hasPets: "",
  dogCount: "",
  petWasteHelp: "",
  selectedPro: null,
  selectedQuote: null,
  proReview: null,
  phoneVerified: false,
  phoneVerification: createEmptyPhoneVerification(),
  emailVerified: false,
  paymentMethodLast4: "",
  paymentMethods: [],
  bookingConfirmed: false,
  customerAccountCreated: false,
  accountClaimed: false,
  isAuthenticated: false,
  properties: [],
  selectedPropertyId: null,
  scheduleChangeRequest: {
    requestedDate: null,
    status: "none",
    requestedAt: null,
  },
  bookings: [],
  user: {
    fullName: "",
    phone: "",
    email: "",
  },
  currentRequest: {
    address: "",
    services: ["Lawn mowing"],
    selectedDate: "",
    propertyDetails: {
      serviceFrequency: "Just this time",
      hasPets: "",
      dogCount: "",
      petWasteHelp: "",
    },
  },
  authentication: {
    isAuthenticated: false,
  },
};

function syncStateSections(state) {
  state.user = {
    fullName: state.fullName || "",
    phone: state.phone || "",
    email: state.email || "",
  };
  state.currentRequest = {
    address: state.address || "",
    services:
      Array.isArray(state.services) && state.services.length > 0
        ? state.services
        : [],
    selectedDate: state.selectedDate || "",
    propertyDetails: {
      serviceFrequency: state.serviceFrequency || "Just this time",
      hasPets: state.hasPets || "",
      dogCount: state.dogCount || "",
      petWasteHelp: state.petWasteHelp || "",
    },
  };
  state.authentication = {
    isAuthenticated: Boolean(state.isAuthenticated),
  };
  state.phoneVerification = {
    ...createEmptyPhoneVerification(),
    ...(state.phoneVerification || {}),
    isVerified: Boolean(
      state.phoneVerification?.isVerified ?? state.phoneVerified
    ),
  };
  state.phoneVerified = Boolean(state.phoneVerification.isVerified);
  state.bookings = Array.isArray(state.bookings) ? state.bookings : [];
  state.properties = normalizeProperties(state.properties, state.address);
  if (!state.selectedPropertyId && state.properties.length > 0) {
    state.selectedPropertyId =
      state.properties.find((property) => property.isPrimary)?.id ||
      state.properties[0].id;
  }
  state.scheduleChangeRequest = {
    requestedDate: null,
    status: "none",
    requestedAt: null,
    ...(state.scheduleChangeRequest || {}),
  };
  state.paymentMethods = normalizePaymentMethods(
    state.paymentMethods,
    state.paymentMethodLast4
  );
}

export function migrateServiceRequestState(savedState) {
  const mergedState = {
    ...initialState,
    ...(savedState || {}),
  };

  const savedUser = savedState?.user || {};
  const savedCurrentRequest = savedState?.currentRequest || {};
  const propertyDetails = savedCurrentRequest.propertyDetails || {};
  const authentication = savedState?.authentication || {};

  mergedState.fullName = savedState?.fullName || savedUser.fullName || "";
  mergedState.phone = savedState?.phone || savedUser.phone || "";
  mergedState.email = savedState?.email || savedUser.email || "";
  mergedState.address = savedState?.address || savedCurrentRequest.address || "";
  mergedState.services =
    savedState?.services ||
    savedCurrentRequest.services ||
    initialState.services;
  mergedState.selectedDate =
    savedState?.selectedDate || savedCurrentRequest.selectedDate || "";
  mergedState.serviceFrequency =
    savedState?.serviceFrequency ||
    propertyDetails.serviceFrequency ||
    "Just this time";
  mergedState.hasPets = savedState?.hasPets || propertyDetails.hasPets || "";
  mergedState.dogCount = savedState?.dogCount || propertyDetails.dogCount || "";
  mergedState.petWasteHelp =
    savedState?.petWasteHelp || propertyDetails.petWasteHelp || "";
  mergedState.isAuthenticated = Boolean(
    savedState?.isAuthenticated ?? authentication.isAuthenticated
  );
  mergedState.selectedQuote = savedState?.selectedQuote || null;
  mergedState.phoneVerification = {
    ...createEmptyPhoneVerification(),
    ...(savedState?.phoneVerification || {}),
    isVerified: Boolean(
      savedState?.phoneVerification?.isVerified ?? savedState?.phoneVerified
    ),
  };
  mergedState.bookings = Array.isArray(savedState?.bookings)
    ? savedState.bookings
    : [];
  mergedState.properties = normalizeProperties(
    savedState?.properties,
    mergedState.address
  );
  mergedState.selectedPropertyId =
    savedState?.selectedPropertyId ||
    mergedState.properties.find((property) => property.isPrimary)?.id ||
    mergedState.properties[0]?.id ||
    null;
  mergedState.scheduleChangeRequest = {
    ...initialState.scheduleChangeRequest,
    ...(savedState?.scheduleChangeRequest || {}),
  };
  mergedState.paymentMethods = normalizePaymentMethods(
    savedState?.paymentMethods,
    savedState?.paymentMethodLast4
  );

  syncStateSections(mergedState);

  return mergedState;
}

function addUniquePaymentMethod(state, method) {
  const safeMethod = normalizePaymentMethod(
    method,
    getCardBrand(method?.cardNumber || method)
  );

  if (!safeMethod) return;

  if (
    !state.paymentMethods.some(
      (savedMethod) => savedMethod.last4 === safeMethod.last4
    )
  ) {
    state.paymentMethods.push(safeMethod);
  }
}

function buildBooking(state) {
  return {
    id: generateStableId("booking"),
    provider: state.selectedPro || {},
    property: {
      address: state.address || "",
    },
    services: Array.isArray(state.services) ? [...state.services] : [],
    serviceDate: state.selectedDate || "",
    price: parsePrice(state.selectedQuote?.price || state.selectedPro?.price),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
}

const serviceRequestSlice = createSlice({
  name: "serviceRequest",
  initialState,
  reducers: {
    saveLeadInfo: (state, action) => {
      const nextPhone = action.payload.phone || "";
      const nextEmail = action.payload.email || "";

      if (nextPhone !== state.phone) {
        resetPhoneVerification(state);
      }

      if (nextEmail !== state.email) {
        state.emailVerified = false;
      }

      state.address = action.payload.address;
      state.fullName = action.payload.fullName;
      state.phone = nextPhone;
      state.email = nextEmail;
      syncStateSections(state);
    },

    updateServiceRequest: (state, action) => {
      const payload = action.payload || {};
      const previousPhone = state.phone;
      const previousEmail = state.email;

      Object.assign(state, payload);

      if (
        Object.prototype.hasOwnProperty.call(payload, "phone") &&
        payload.phone !== previousPhone
      ) {
        resetPhoneVerification(state);
      }

      if (
        Object.prototype.hasOwnProperty.call(payload, "email") &&
        payload.email !== previousEmail
      ) {
        state.emailVerified = false;
      }

      syncStateSections(state);
    },

    saveSelectedPro: (state, action) => {
      state.selectedPro = action.payload;
      state.selectedQuote = action.payload
        ? {
            providerId: action.payload.id,
            providerName: action.payload.name,
            price: action.payload.price,
            selectedAt: new Date().toISOString(),
          }
        : null;
      state.bookingConfirmed = false;
      syncStateSections(state);
    },

    verifyPhoneNumber: (state) => {
      state.phoneVerified = true;
      state.phoneVerification = {
        codeSent: true,
        isVerified: true,
        sentAt: state.phoneVerification?.sentAt || new Date().toISOString(),
        error: null,
      };
      state.isAuthenticated = true;
      syncStateSections(state);
    },

    sendPhoneVerificationCode: (state) => {
      if (!state.phone) {
        state.phoneVerification = {
          ...createEmptyPhoneVerification(),
          error:
            "We could not send a verification code because no phone number is saved.",
        };
        return;
      }

      state.phoneVerification = {
        codeSent: true,
        isVerified: false,
        sentAt: new Date().toISOString(),
        error: null,
      };
      state.phoneVerified = false;
    },

    verifyPhoneCode: (state, action) => {
      const code = String(action.payload || "").trim();

      if (!code) {
        state.phoneVerification.error = "Enter the six-digit code.";
        return;
      }

      if (!state.phoneVerification.codeSent) {
        state.phoneVerification.error =
          "Request a new verification code before continuing.";
        return;
      }

      if (isVerificationExpired(state.phoneVerification.sentAt)) {
        state.phoneVerification.isVerified = false;
        state.phoneVerified = false;
        state.phoneVerification.error =
          "That verification code has expired. Resend a new code.";
        return;
      }

      if (code !== MOCK_VERIFICATION_CODE) {
        state.phoneVerification.error = "That verification code is incorrect.";
        return;
      }

      state.phoneVerification = {
        ...state.phoneVerification,
        codeSent: true,
        isVerified: true,
        error: null,
      };
      state.phoneVerified = true;
      state.isAuthenticated = true;
      syncStateSections(state);
    },

    clearPhoneVerificationError: (state) => {
      state.phoneVerification = {
        ...createEmptyPhoneVerification(),
        ...(state.phoneVerification || {}),
        error: null,
      };
    },

    verifyEmailAddress: (state) => {
      state.emailVerified = true;
    },

    savePaymentMethod: (state, action) => {
      const last4 = getLast4(action.payload);

      if (!last4) {
        state.paymentMethodLast4 = "";
        state.paymentMethods = [];
        return;
      }

      addUniquePaymentMethod(state, action.payload);
      state.paymentMethodLast4 = last4;
      syncStateSections(state);
    },

    addPaymentMethod: (state, action) => {
      addUniquePaymentMethod(state, state.paymentMethodLast4);
      addUniquePaymentMethod(state, action.payload);

      if (!state.paymentMethodLast4) {
        state.paymentMethodLast4 = getLast4(action.payload);
      }

      syncStateSections(state);
    },

    selectPaymentMethod: (state, action) => {
      const last4 = getLast4(action.payload);

      if (
        last4 &&
        state.paymentMethods.some((savedMethod) => savedMethod.last4 === last4)
      ) {
        state.paymentMethodLast4 = last4;
      }
    },

    deletePaymentMethod: (state, action) => {
      const last4 = getLast4(action.payload);

      state.paymentMethods = state.paymentMethods.filter(
        (savedMethod) => savedMethod.last4 !== last4
      );

      if (state.paymentMethodLast4 === last4) {
        state.paymentMethodLast4 = "";
      }
    },

    updateAccountDetails: (state, action) => {
      const payload = action.payload || {};

      if (Object.prototype.hasOwnProperty.call(payload, "phone")) {
        const nextPhone = payload.phone || "";

        if (nextPhone !== state.phone) {
          resetPhoneVerification(state);
        }

        state.phone = nextPhone;
      }

      if (Object.prototype.hasOwnProperty.call(payload, "email")) {
        const nextEmail = payload.email || "";

        if (nextEmail !== state.email) {
          state.emailVerified = false;
        }

        state.email = nextEmail;
      }

      if (Object.prototype.hasOwnProperty.call(payload, "address")) {
        const nextAddress = payload.address || "";

        state.address = nextAddress;
        addUniqueProperty(state.properties, nextAddress, {
          primaryAddress: nextAddress,
          isPrimary: true,
        });
      }

      if (Object.prototype.hasOwnProperty.call(payload, "fullName")) {
        state.fullName = payload.fullName || "";
      }

      syncStateSections(state);
    },

    saveServiceFrequency: (state, action) => {
      state.serviceFrequency = action.payload || "Just this time";
      syncStateSections(state);
    },

    saveProReview: (state, action) => {
      state.proReview = action.payload;
    },

    clearSelectedPro: (state) => {
      state.selectedPro = null;
      state.selectedQuote = null;
      state.proReview = null;
      state.bookingConfirmed = false;
    },

    claimAccount: (state) => {
      state.accountClaimed = true;
      state.customerAccountCreated = true;
      state.isAuthenticated = true;
      syncStateSections(state);
    },

    loginCustomer: (state) => {
      state.isAuthenticated = true;
      syncStateSections(state);
    },

    signOutCustomer: (state) => {
      state.isAuthenticated = false;
      syncStateSections(state);
    },

    addProperty: (state, action) => {
      const payload = action.payload || {};
      const shouldBePrimary =
        typeof payload === "object" && Boolean(payload.isPrimary);

      addUniqueProperty(state.properties, payload, {
        primaryAddress: state.address,
        isPrimary: shouldBePrimary,
      });

      if (shouldBePrimary) {
        const primaryProperty = state.properties.find((property) => property.isPrimary);
        state.selectedPropertyId = primaryProperty?.id || state.selectedPropertyId;
        state.address = primaryProperty?.address || state.address;
      }

      syncStateSections(state);
    },

    selectProperty: (state, action) => {
      const property = state.properties.find(
        (savedProperty) => savedProperty.id === action.payload
      );

      if (property) {
        state.selectedPropertyId = property.id;
      }
    },

    setPrimaryProperty: (state, action) => {
      const property = state.properties.find(
        (savedProperty) => savedProperty.id === action.payload
      );

      if (!property) return;

      state.properties.forEach((savedProperty) => {
        savedProperty.isPrimary = savedProperty.id === property.id;
      });
      state.selectedPropertyId = property.id;
      state.address = property.address;
      syncStateSections(state);
    },

    deleteProperty: (state, action) => {
      const propertyId = action.payload;
      const deletedProperty = state.properties.find(
        (property) => property.id === propertyId
      );

      state.properties = state.properties.filter(
        (property) => property.id !== propertyId
      );

      if (state.selectedPropertyId === propertyId) {
        state.selectedPropertyId = state.properties[0]?.id || null;
      }

      if (deletedProperty?.isPrimary && state.properties.length > 0) {
        state.properties[0].isPrimary = true;
        state.address = state.properties[0].address;
        state.selectedPropertyId = state.properties[0].id;
      }

      if (state.properties.length === 0) {
        state.address = "";
        state.selectedPropertyId = null;
      }

      syncStateSections(state);
    },

    requestScheduleChange: (state, action) => {
      state.scheduleChangeRequest = {
        requestedDate: action.payload,
        status: "pending",
        requestedAt: new Date().toISOString(),
      };
    },

    cancelScheduleChangeRequest: (state) => {
      state.scheduleChangeRequest = {
        requestedDate: null,
        status: "cancelled",
        requestedAt: state.scheduleChangeRequest?.requestedAt || null,
      };
    },

    confirmBooking: (state) => {
      const booking = buildBooking(state);

      state.bookings.push(booking);
      state.bookingConfirmed = true;
      state.customerAccountCreated = true;
      state.accountClaimed = true;
      state.isAuthenticated = true;

      if (state.address) {
        addUniqueProperty(state.properties, state.address, {
          primaryAddress: state.address,
          isPrimary: state.properties.length === 0,
        });
      }

      syncStateSections(state);
    },

    resetServiceRequest: () => initialState,
  },
});

export const {
  saveLeadInfo,
  updateServiceRequest,
  saveSelectedPro,
  verifyPhoneNumber,
  sendPhoneVerificationCode,
  verifyPhoneCode,
  clearPhoneVerificationError,
  verifyEmailAddress,
  savePaymentMethod,
  addPaymentMethod,
  selectPaymentMethod,
  deletePaymentMethod,
  updateAccountDetails,
  saveServiceFrequency,
  saveProReview,
  clearSelectedPro,
  claimAccount,
  loginCustomer,
  signOutCustomer,
  addProperty,
  selectProperty,
  setPrimaryProperty,
  deleteProperty,
  requestScheduleChange,
  cancelScheduleChangeRequest,
  confirmBooking,
  resetServiceRequest,
} = serviceRequestSlice.actions;

export default serviceRequestSlice.reducer;
