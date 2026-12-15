export interface CheckboxProps {
	checked: boolean;
	setChecked: (checked: boolean) => void;
	children: string; // Label
	width?: string; // Optional tailwind width value, default to w-auto;
}

export default function Checkbox({ checked, setChecked, children: label, width = "w-auto" }: CheckboxProps) {
	const sharedClass = "transition-all duration-200";
	const unCheckedClass = sharedClass + " border-[1.2px] border-[#6B7280]";
	const checkedClass = sharedClass + " bg-brand border-[1.2px] border-brand";

	return (
		<label className={`flex items-center gap-2 font-regular text-[14px] cursor-pointer ${width}`}>
			<input
				type="checkbox"
				checked={checked}
				onChange={(e) => setChecked(e.target.checked)}
				className={`relative w-5 h-5 rounded-button appearance-none ${checked ? checkedClass : unCheckedClass}`}
			/>
			<span>{label}</span>
		</label >
	)
}
