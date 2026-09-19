import { useEffect } from "react";

export function useGooglePlacesAutocomplete(inputRef, onPlaceSelected) {
  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    const autocomplete = new window.google.maps.places.Autocomplete(
      inputRef.current,
      {
        types: ["address"],
        componentRestrictions: { country: "us" },
        fields: ["formatted_address", "geometry", "place_id"],
      }
    );

    const listener = autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();

      if (!place?.formatted_address) return;

      onPlaceSelected({
        address: place.formatted_address,
        placeId: place.place_id,
        lat: place.geometry?.location?.lat(),
        lng: place.geometry?.location?.lng(),
      });
    });

    return () => {
      window.google.maps.event.removeListener(listener);
    };
  }, [inputRef, onPlaceSelected]);
}
