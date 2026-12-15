export interface TextInputProps {
	value: string;
	children: string; // Label
	onChange: (value: string) => void;
	type?: 'text' | 'password' | 'email';
	placeholder?: string;
	id?: string; // For use with labels and accessibility.
	radius?: string; // Optional tailwind radius value, default to button rounded-radius variable
	width?: string; // Optional tailwind width value, default to w-auto;
}

export default function TextInput({ value, onChange, type = 'text', id, children: label, radius = "rounded-button", placeholder = "", width = "w-auto" }: TextInputProps) {
	const input = (
		<input
			type={type}
			value={value}
			placeholder={placeholder}
			id={id}
			onChange={(e) => onChange(e.target.value)}
			className={`px-3.5 py-2.5 ${radius} text-[18px] border-[1px] border-[#6B7280] focus:outline-none focus:border-brand w-full`}
		/>
	)

	return (
		<label htmlFor={id} className={`flex flex-col gap-2 font-[600] text-[14px] ${width}`}>
			<span>{label}</span>
			{input}
		</label>
	)
}
