interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    loading?: boolean;
}

export default function SearchBar({
    value,
    onChange,
    placeholder,
    loading,
}: SearchBarProps) {
    return (
        <div className="search-box">
            {loading ? (
                <span className="search-spinner" />
            ) : (
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                </svg>
            )}
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
        </div>
    );
}
