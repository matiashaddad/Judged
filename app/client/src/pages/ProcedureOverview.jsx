import { useTranslation } from "react-i18next"
import { Headings } from "../components/Headings/Headings"
import { Text } from "../components/Text/Text"
import { useLocation, useNavigate, useSearchParams } from "react-router-dom"
import { ActionCard } from "../components/ActionCard/ActionCard"
import { setCity, setLegalStatus } from "../utilities/procedureUtilities"

export const ProcedureOverview = () => {
	const { t } = useTranslation()
	const searchParams = useSearchParams()
	const navigate = useNavigate()
	const location = useLocation();

	const ageParam = searchParams[0].get("isAdult")
	const cityParam = searchParams[0].get("city")

	const handleClick = (target) => {
		navigate(target, { state: { from: location } })
	}
	return (
		<div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
			<div className='flex flex-col w-full gap-2 py-6'>
				<Headings heading={"h2"} title={t("pages.procedurePage.title")} />
				<Text type="body-xs" weight="regular" color="regular">
					{t("pages.procedurePage.description")}
				</Text>
				{
					setCity(cityParam) && <Text type="body-xs" weight="semi-bold" color="black">
						{t("pages.procedurePage.summary", {
							legalStatus: setLegalStatus(ageParam),
							city: setCity(cityParam),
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
					step={t("pages.procedurePage.procedures.arrestAndBail.stepNumber")}
					title={t("pages.procedurePage.procedures.arrestAndBail.title")}
					onClickHandler={() => handleClick(`/procedures/arrestAndBail?city=${cityParam}&isAdult=${ageParam}`)}
				/>
				<ActionCard
					style={"h1"}
					step={t("pages.procedurePage.procedures.firstCourtAppearance.stepNumber")}
					title={t("pages.procedurePage.procedures.firstCourtAppearance.title")}
					onClickHandler={() => handleClick(`/procedures/firstCourtAppearance?city=${cityParam}&isAdult=${ageParam}`)}
				/>
				<ActionCard
					style={"h1"}
					step={t("pages.procedurePage.procedures.prepareForTrial.stepNumber")}
					title={t("pages.procedurePage.procedures.prepareForTrial.title")}
					onClickHandler={() => handleClick(`/procedures/prepareForTrial?city=${cityParam}&isAdult=${ageParam}`)}
				/>
			</div>
		</div>
	)
}
