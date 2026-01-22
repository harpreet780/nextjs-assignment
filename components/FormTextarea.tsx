interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
}

export default function FormTextarea({ label, error, className = "", ...props }: FormTextareaProps) {
    return (
        <div className="flex flex-col gap-2 w-full group">
            <label className="text-sm font-semibold text-gray-800">
                {label}
            </label>
            <div className="relative">
                <textarea
                    className={`w-full px-4 py-3 text-gray-900 bg-white border-2 rounded-lg outline-none transition-colors duration-200 focus:border-emerald-500 min-h-[120px] resize-none ${error ? "border-red-400 focus:border-red-500" : "border-gray-200"
                        } ${className}`}
                    {...props}
                />
            </div>
            {error && (
                <span className="text-xs text-red-500 font-medium">{error}</span>
            )}
        </div>
    );
}
