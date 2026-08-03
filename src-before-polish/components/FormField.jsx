export default function FormField({
  label,
  error,
  children,
}) {
  return (
    <div>
      <label
        className="
          mb-3
          block
          text-[10px]
          font-bold
          uppercase
          tracking-[0.14em]
          text-white/35
        "
      >
        {label}
      </label>

      {children}

      {error && (
        <p
          className="
            mt-2
            text-xs
            font-medium
            text-[#2563EB]
          "
        >
          {error}
        </p>
      )}
    </div>
  );
}
