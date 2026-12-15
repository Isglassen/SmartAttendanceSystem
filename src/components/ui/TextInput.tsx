export interface TextInputProps {
	value: string;
	children: string; // Label
	onChange: (value: string) => void;
	type?: 'text' | 'password' | 'email';
	placeholder?: string;
	className?: string;
	id?: string; // For use with labels and accessibility.
}

export default function TextInput({ value, onChange, type = 'text', className = '', id, children: label }: TextInputProps) {
	const input = (
		<input
			type={type}
			value={value}
			placeholder=""
			id={id}
			onChange={(e) => onChange(e.target.value)}
			className={"px-3.5 py-2.5 rounded-button text-[18px] border-[1px] border-[#6B7280] focus:outline-none focus:border-brand " + className}
		/>
	)

	return (
		<label htmlFor={id} className="flex flex-col gap-2 font-[600] text-[14px]">
			<span>{label}</span>
			{input}
		</label>
	)
}
