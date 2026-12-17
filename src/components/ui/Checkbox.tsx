export interface CheckboxProps {
	checked: boolean;
	setChecked: (checked: boolean) => void;
	children: string; // Label
	width?: string; // Optional tailwind width value, default to w-auto;
}

export default function Checkbox({ checked, setChecked, children: label, width = "w-auto" }: CheckboxProps) {
	return (
		<label className={`flex items-center gap-2 font-normal text-[14px] cursor-pointer ${width}`}>
			<span className="relative inline-flex">
				<input
					type="checkbox"
					checked={checked}
					onChange={(e) => setChecked(e.target.checked)}
					className={`peer size-5 rounded-button appearance-none transition-all duration-200 bg-white border-[1.2px] border-[#6B7280] checked:bg-brand checked:border-brand`}
				/>
				<svg className="absolute inset-0 size-5 pointer-events-none invisible peer-checked:visible" viewBox="0 0 20 20" fill="none" aria-hidden="true">
					<path d="m5 10 3.5 3.5L15 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</span>
			<span>{label}</span>
		</label >
	)
}
