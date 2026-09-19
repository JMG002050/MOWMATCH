function FormError({ id, message }) {
  if (!message) return null;

  return (
    <p id={id} className="mt-2 text-sm font-bold text-red-600">
      {message}
    </p>
  );
}

export default FormError;
