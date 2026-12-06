import { configureStore } from "@reduxjs/toolkit";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, test } from "vitest";

import App from "./App";
import serviceRequestReducer from "./features/serviceRequest/serviceRequestSlice";

function createTestStore(preloadedServiceRequest = {}) {
  return configureStore({
    reducer: {
      serviceRequest: serviceRequestReducer,
    },
    preloadedState: {
      serviceRequest: {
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
        phoneVerification: {
          codeSent: false,
          isVerified: false,
          sentAt: null,
          error: null,
        },
        emailVerified: false,
        paymentMethodLast4: "",
        paymentMethods: [],
        bookingConfirmed: false,
        customerAccountCreated: false,
        accountClaimed: false,
        isAuthenticated: false,
        properties: [],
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
        ...preloadedServiceRequest,
      },
    },
  });
}

function renderApp(route, preloadedServiceRequest) {
  const store = createTestStore(preloadedServiceRequest);

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  return store;
}

function getRequestSubmitButton() {
  return screen.getAllByRole("button", { name: /see my prices/i }).at(-1);
}

beforeEach(() => {
  cleanup();
  localStorage.clear();
});

describe("protected routes", () => {
  test("redirects an unauthenticated user away from a protected route", async () => {
    renderApp("/dashboard", {
      customerAccountCreated: true,
      authentication: { isAuthenticated: false },
    });

    expect(
      await screen.findByRole("heading", { name: /log in to mowmatch/i })
    ).toBeInTheDocument();
  });

  test("logging out prevents access to the dashboard", async () => {
    const user = userEvent.setup();
    const store = renderApp("/dashboard", {
      fullName: "Ada Lovelace",
      phone: "(512) 430-8557",
      customerAccountCreated: true,
      accountClaimed: true,
      bookingConfirmed: true,
      isAuthenticated: true,
      authentication: { isAuthenticated: true },
    });

    await user.click(screen.getByRole("button", { name: /open menu/i }));
    await user.click(
      within(screen.getByRole("dialog", { name: /mowmatch navigation/i }))
        .getByRole("button", { name: /logout/i })
    );

    expect(store.getState().serviceRequest.isAuthenticated).toBe(false);

    cleanup();

    renderApp("/dashboard", {
      fullName: "Ada Lovelace",
      phone: "(512) 430-8557",
      customerAccountCreated: true,
      accountClaimed: true,
      isAuthenticated: false,
      authentication: { isAuthenticated: false },
    });

    expect(
      await screen.findByRole("heading", { name: /log in to mowmatch/i })
    ).toBeInTheDocument();
  });
});

describe("service request validation", () => {
  test("a missing required field displays an error", async () => {
    const user = userEvent.setup();
    renderApp("/request-service");

    await user.click(getRequestSubmitButton());

    expect(await screen.findByText(/enter your full name/i)).toBeInTheDocument();
  });

  test("selecting and removing a service is validated", async () => {
    const user = userEvent.setup();
    renderApp("/request-service", {
      address: "123 Grass St",
      fullName: "Sam Green",
      phone: "(512) 430-8557",
      selectedDate: "2099-07-28",
      hasPets: "No pets",
    });

    await user.click(screen.getByRole("button", { name: /lawn mowing/i }));
    await user.click(getRequestSubmitButton());

    await waitFor(() => {
      expect(
        screen.getAllByText(/choose at least one service/i).length
      ).toBeGreaterThan(0);
    });
  });

  test("a past date is rejected", async () => {
    const user = userEvent.setup();
    renderApp("/request-service", {
      address: "123 Grass St",
      fullName: "Sam Green",
      phone: "(512) 430-8557",
      services: ["Lawn mowing"],
      selectedDate: "2000-01-01",
      hasPets: "No pets",
    });

    await user.click(getRequestSubmitButton());

    expect(
      await screen.findByText(/not in the past/i)
    ).toBeInTheDocument();
  });
});

describe("checkout", () => {
  test("hiring a pro routes the user to phone verification", async () => {
    const user = userEvent.setup();
    const store = renderApp("/quotes", {
      address: "123 Grass St",
      fullName: "Sam Green",
      phone: "(512) 430-8557",
      services: ["Lawn mowing"],
      selectedDate: "2099-07-28",
      hasPets: "No pets",
    });

    await user.click(screen.getAllByRole("button", { name: /hire pro/i })[0]);

    expect(
      await screen.findByRole("heading", { name: /verify your phone/i })
    ).toBeInTheDocument();
    expect(store.getState().serviceRequest.selectedPro?.name).toBe(
      "Chris Lawn Care"
    );
  });

  test("checkout redirects to phone verification before payment", async () => {
    renderApp("/checkout", {
      address: "123 Grass St",
      fullName: "Sam Green",
      phone: "(512) 430-8557",
      selectedPro: {
        id: 1,
        name: "Chris Lawn Care",
        rating: 4.9,
        reviews: 128,
        price: "$45",
        image: "https://example.com/pro.jpg",
      },
    });

    expect(
      await screen.findByRole("heading", { name: /verify your phone/i })
    ).toBeInTheDocument();
  });

  test("an empty verification code displays an error", async () => {
    const user = userEvent.setup();
    renderApp("/verify-phone", {
      address: "123 Grass St",
      fullName: "Sam Green",
      phone: "(512) 430-8557",
      selectedPro: {
        id: 1,
        name: "Chris Lawn Care",
        rating: 4.9,
        reviews: 128,
        price: "$45",
        image: "https://example.com/pro.jpg",
      },
      phoneVerification: {
        codeSent: true,
        isVerified: false,
        sentAt: new Date().toISOString(),
        error: null,
      },
    });

    await user.click(screen.getByRole("button", { name: /verify code/i }));

    expect(
      await screen.findByText(/enter the six-digit code/i)
    ).toBeInTheDocument();
  });

  test("a successful checkout adds a booking", async () => {
    const user = userEvent.setup();
    const store = renderApp("/checkout", {
      address: "123 Grass St",
      fullName: "Sam Green",
      phone: "(512) 430-8557",
      services: ["Lawn mowing"],
      selectedDate: "2099-07-28",
      hasPets: "No pets",
      selectedPro: {
        id: 1,
        name: "Chris Lawn Care",
        rating: 4.9,
        reviews: 128,
        price: "$45",
        image: "https://example.com/pro.jpg",
      },
      phoneVerified: true,
      phoneVerification: {
        codeSent: true,
        isVerified: true,
        sentAt: new Date().toISOString(),
        error: null,
      },
      customerAccountCreated: true,
      isAuthenticated: true,
      authentication: { isAuthenticated: true },
    });

    await user.type(screen.getByLabelText(/name on card/i), "Sam Green");
    await user.type(
      screen.getByLabelText(/card number/i),
      "4242424242424242"
    );
    await user.type(screen.getByLabelText(/exp/i), "1299");
    await user.type(screen.getByLabelText(/cvc/i), "123");
    await user.click(screen.getByRole("button", { name: /confirm booking/i }));

    await waitFor(() => {
      expect(store.getState().serviceRequest.bookings).toHaveLength(1);
    });

    expect(store.getState().serviceRequest.bookings[0]).toMatchObject({
      provider: { name: "Chris Lawn Care" },
      property: { address: "123 Grass St" },
      services: ["Lawn mowing"],
      serviceDate: "2099-07-28",
      price: 45,
      status: "confirmed",
    });
  });
});

describe("property removal confirmation", () => {
  function renderProperties() {
    return renderApp("/dashboard/properties", {
      fullName: "Sam Green",
      address: "123 Grass St",
      customerAccountCreated: true,
      bookingConfirmed: true,
      isAuthenticated: true,
      authentication: { isAuthenticated: true },
      selectedPropertyId: "rental",
      properties: [
        { id: "home", address: "123 Grass St", isPrimary: true },
        { id: "rental", address: "456 Oak Avenue", isPrimary: false },
      ],
      bookings: [
        { id: "booking-1", property: { address: "456 Oak Avenue" }, status: "confirmed" },
      ],
    });
  }

  test("renders outside the route wrapper, traps focus, and cancels with Escape", async () => {
    const user = userEvent.setup();
    const store = renderProperties();
    const trigger = screen.getByRole("button", { name: "Remove 456 Oak Avenue" });
    const appContainer = trigger.closest(".route-transition").parentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousPageOverflow = document.documentElement.style.overflow;

    await user.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Remove this property?" });
    const cancel = within(dialog).getByRole("button", { name: "Cancel" });
    const confirm = within(dialog).getByRole("button", { name: "Remove Property" });
    expect(dialog.parentElement.parentElement).toBe(document.body);
    expect(dialog).toHaveAccessibleDescription(/456 Oak Avenue.*Booking history/);
    expect(cancel).toHaveFocus();
    expect(appContainer).toHaveAttribute("inert");
    expect(appContainer).toHaveAttribute("aria-hidden", "true");
    expect(document.body.style.overflow).toBe("hidden");
    expect(document.documentElement.style.overflow).toBe("hidden");

    await user.tab({ shift: true });
    expect(confirm).toHaveFocus();
    await user.tab();
    expect(cancel).toHaveFocus();
    await user.tab();
    expect(confirm).toHaveFocus();
    await user.tab();
    expect(cancel).toHaveFocus();
    trigger.focus();
    expect(cancel).toHaveFocus();
    dialog.focus();
    await user.tab({ shift: true });
    expect(confirm).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(store.getState().serviceRequest.properties).toHaveLength(2);
    expect(appContainer).not.toHaveAttribute("inert");
    expect(appContainer).not.toHaveAttribute("aria-hidden");
    expect(document.body.style.overflow).toBe(previousBodyOverflow);
    expect(document.documentElement.style.overflow).toBe(previousPageOverflow);
  });

  test("Cancel restores focus to the detail action and leaves properties intact", async () => {
    const user = userEvent.setup();
    const store = renderProperties();
    const trigger = screen.getByRole("button", { name: "Remove Property" });

    await user.click(trigger);
    await user.click(screen.getByRole("button", { name: "Cancel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(store.getState().serviceRequest.properties).toHaveLength(2);
  });

  test.each(["Remove 456 Oak Avenue", "Remove Property"])(
    "confirming from %s preserves booking history and moves focus to a surviving action",
    async (triggerName) => {
      const user = userEvent.setup();
      const store = renderProperties();
      const originalBookings = store.getState().serviceRequest.bookings;

      expect(screen.queryByRole("button", { name: "Remove 123 Grass St" })).not.toBeInTheDocument();
      await user.click(screen.getByRole("button", { name: triggerName }));
      await user.click(
        within(screen.getByRole("dialog")).getByRole("button", { name: "Remove Property" })
      );

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(store.getState().serviceRequest.properties).toHaveLength(1);
      expect(store.getState().serviceRequest.properties).toMatchObject([
        { id: "home", address: "123 Grass St", isPrimary: true },
      ]);
      expect(store.getState().serviceRequest.bookings).toEqual(originalBookings);
      expect(screen.getByRole("button", { name: "Add a New Property" })).toHaveFocus();
    }
  );

  test("unmounting an open confirmation restores page scrolling and background attributes", async () => {
    const user = userEvent.setup();
    renderProperties();
    const trigger = screen.getByRole("button", { name: "Remove 456 Oak Avenue" });
    const appContainer = trigger.closest(".route-transition").parentElement;
    const previousBodyOverflow = document.body.style.overflow;
    const previousPageOverflow = document.documentElement.style.overflow;
    appContainer.setAttribute("aria-hidden", "false");

    await user.click(trigger);
    cleanup();

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(appContainer).not.toHaveAttribute("inert");
    expect(appContainer).toHaveAttribute("aria-hidden", "false");
    expect(document.body.style.overflow).toBe(previousBodyOverflow);
    expect(document.documentElement.style.overflow).toBe(previousPageOverflow);
  });
});
