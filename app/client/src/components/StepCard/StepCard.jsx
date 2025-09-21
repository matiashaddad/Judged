import { useTranslation } from "react-i18next"

import { Headings } from "../Headings/Headings"
import { Text } from "../Text/Text";

export const StepCard = ({ title, description, onClickHandler }) => {
	const { t } = useTranslation()

	return (
		<div
			className="relative flex flex-col gap-4 py-12 px-6 bg-white border border-midnight-purple rounded-2xl"
		>
			<button className="absolute top-4 right-4 hover:cursor-pointer hover:animate-ping" onClick={onClickHandler}>
				<svg
					className="w-8 h-8"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
			<Headings heading="h4" title={t(title)} />
			<span className="text-start whitespace-pre-line">
				<Text type={"body-sm"} weight={"regular"} color={"regular"}>{t(description)}</Text>
			</span>
		</div>
	)
}
