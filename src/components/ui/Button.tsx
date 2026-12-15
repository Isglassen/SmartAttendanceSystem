export type ButtonStyle = 'primary' | 'secondary';

export interface ButtonProps {
	children: string; // Label
	onClick?: () => void;
	style?: ButtonStyle;
	className?: string;
}

const BUTTON_STYLES: Record<ButtonStyle, string> = {
	primary: 'bg-brand text-white hover:bg-brand-dark',
	secondary: 'bg-interact-surface text-brand hover:bg-interact-surface-hover',
}

export default function Button({ children, style = 'primary', className = '', onClick = () => { } }: ButtonProps) {
	return (
		<button
			onClick={onClick}
			className={`px-4 py-3 rounded-button text-[18px] ${BUTTON_STYLES[style]} ${className}`}
		>{children}</ button>
	)
}
