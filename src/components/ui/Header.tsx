import { useEffect, useState } from "react"

export interface HeaderProps<T extends string> {
	navContent: T[],
	activePage: T,
	setActivePage: (activePage: T) => void
}

export default function Header<T extends string>({ navContent, activePage, setActivePage }: HeaderProps<T>) {
	const [clickCounter, setClickCounter] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setClickCounter(0);
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	function funnyLogotypeButton() {
		setClickCounter(current => current + 1)

		if (clickCounter >= 12) {
			setClickCounter(0);
			console.log("WAH")
		}
	}

	return (
		<header className="flex items-center flex-col w-full text-white">
			<div className="bg-[#1D4ED8] flex items-center flex-col w-full mb-[16px]">
				<img onClick={funnyLogotypeButton} id="logotype" src={undefined} alt="logotype" className="top-0 left-0 absolute" />
				<h1 className="text-[40px]">Smart Attendance System</h1>
			</div>
			<nav className="bg-[#1D4ED8] flex justify-center flex-row text-[15px] w-fit h-[30px] rounded-[14px] overflow-hidden gap-[4px]">
				{navContent.map((nc, i) =>
					<div onClick={() => setActivePage(nc)} className="flex justify-center items-center w-[165px] text-center outline-[2px] outline-white p-[4px]" key={nc}>
						<div className={`bg-black w-full h-full ${i === 0 ? "rounded-l-[10px]" : "rounded-l-[2px]"} ${ i === navContent.length-1 ? "rounded-r-[10px]" : "rounded-r-[2px]"} outline-[1px] outline-white` }>{nc}</div>
					</div>
				)}
			</nav>
		</header>
	)

}