export type ButtonStyle = keyof typeof BUTTON_STYLES;

export interface ButtonProps {
	children: string; // Label
	onClick?: () => void;
	style?: ButtonStyle;
	radius?: string; // Optional tailwind radius value, default to rounded-button;
	width?: string; // Optional tailwind width value, default to w-fit;
}

const BUTTON_STYLES = {
	primary: 'bg-brand text-white hover:bg-brand-dark',
	secondary: 'bg-interact-surface text-brand hover:bg-interact-surface-hover',
}

export default function Button({ children, style = 'primary', onClick = () => { }, radius = "rounded-button", width = "w-fit" }: ButtonProps) {
	return (
		<button
			onClick={onClick}
			className={`px-4 py-3 ${radius} text-[18px] ${width} ${BUTTON_STYLES[style]}`}
		>{children}</ button>
	)
}
