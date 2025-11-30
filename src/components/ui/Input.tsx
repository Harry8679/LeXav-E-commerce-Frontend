type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, ...props }: InputProps) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block mb-1 font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        {...props}
        className="
          w-full px-4 py-2 rounded-lg border 
          focus:ring-2 focus:ring-blue-500
          focus:border-blue-500 outline-none transition
        "
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}