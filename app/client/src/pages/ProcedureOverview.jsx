import { useTranslation } from "react-i18next"
import { Headings } from "../components/Headings/Headings"
import { Text } from "../components/Text/Text"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { ActionCard } from "../components/ActionCard/ActionCard"

export const ProcedureOverview = () => {
	const { t } = useTranslation()
	const params = useSearchParams()
	const navigate = useNavigate()
	const location = useLocation();

	const handleClick = (target) => {
		navigate(target, { state: { from: location } })
	}

	const setLegalStatus = () => {
		let legalStatus = ""
		const isAdult = params[0].get("isAdult")
		switch (isAdult) {
			case t("pages.helpRequestPage.inputs.age.yes"):
				legalStatus = t("pages.procedurePage.legalStatus.adult")
				break
			case t("pages.helpRequestPage.inputs.age.no"):
				legalStatus = t("pages.procedurePage.legalStatus.minor")
				break
			case t("pages.helpRequestPage.inputs.age.maybe"):
			default:
				legalStatus = t("pages.procedurePage.legalStatus.unknown")
				break
		}
		return legalStatus
	}

	const setCity = () => {
		const city = params[0].get("city")
		if (!city) return ""
		const cityStringArray = city.split("_")
		const capitalized = cityStringArray
			.map(str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase())
			.join(" ")
		return capitalized
	}
	return (
		<div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
			<div className='flex flex-col w-full gap-2 py-6'>
				<Headings heading={"h2"} title={t("pages.procedurePage.title")} />
				<Text type="body-xs" weight="regular" color="regular">
					{t("pages.procedurePage.description")}
				</Text>
				{
					setCity() && <Text type="body-xs" weight="semi-bold" color="black">
						{t("pages.procedurePage.summary", {
							legalStatus: setLegalStatus(),
							city: setCity(),
							state: "Florida"
						})}
					</Text>
				}
				<Text type="body-xs" weight="regular" color="regular">
					{t("pages.procedurePage.instructions")}
				</Text>
			</div>
			<div className='flex flex-col w-full gap-12 py-6'>
				<ActionCard
					style={"h1"}
					step="01"
					title={t("pages.procedurePage.procedures.arrestAndBail")}
					onClickHandler={() => handleClick("/procedures/arrestAndBail")}
				/>
				<ActionCard
					style={"h1"}
					step="02"
					title={t("pages.procedurePage.procedures.firstCourtAppearance")}
					onClickHandler={() => handleClick("/procedures/firstCourtAppearance")}
				/>
				<ActionCard
					style={"h1"}
					step="03"
					title={t("pages.procedurePage.procedures.prepareForTrial")}
					onClickHandler={() => handleClick("/procedures/prepareForTrial")}
				/>
			</div>
		</div>
	)
}
