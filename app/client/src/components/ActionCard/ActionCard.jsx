import { useTranslation } from "react-i18next"
import classNames from 'classnames';

import { Headings } from "../Headings/Headings"
import { Text } from "../Text/Text";

export const ActionCard = ({ style = ["h1", "h2", "h3", "h5"], step, title, description, onClickHandler }) => {
	const { t } = useTranslation()
	const renderTitle = () => {
		switch (style) {
			case "h1":
				return <Headings heading={style} title={step} />
			case "h2":
				return <span className="justify-center flex gap-4 items-center"><Headings heading={style} title={step} /> <Headings heading={"h3"} title={t(title)} /></span>
			case "h3":
				return <Headings heading={style} title={t(title)} />
			case "h5":
				return (
					<span className="flex justify-between">
						<Headings heading={style} title={t(title)} />
						<svg
							className="w-6 h-6"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
						</svg>
					</span>
				)
		}
	}

	const renderDescription = () => {
		switch (style) {
			case "h1":
				return <Headings heading={"h4"} title={t(title)} />
			case "h2":
			default:
				return <Text type={"body-sm"} weight={"bold"} color={"regular"}>{t(description)}</Text>
		}
	}

	return (
		<button
			className={classNames("w-full hover:cursor-pointer transition-colors duration-500 flex flex-col bg-white border border-gray-600 shadow-lg/25 rounded-3xl", {
				"p-9": style === "h1",
				"p-6": style !== "h1",
				"hover:border-black text-start": style === "h5",
				"hover:bg-light-purple": style !== "h5",
			})}
			onClick={onClickHandler}
		>
			{renderTitle()}
			{renderDescription()}
		</button>
	)
}
