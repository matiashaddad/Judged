import { useTranslation } from "react-i18next"
import { useEffect, useState } from "react"
import { useParams, useSearchParams } from "react-router-dom"

import { Headings } from "../components/Headings/Headings"
import { Text } from "../components/Text/Text"
import { ActionCard } from "../components/ActionCard/ActionCard"
import { StepCard } from "../components/StepCard/StepCard"
import { setCity, setLegalStatus } from "../utilities/procedureUtilities"

import mockQueries from "../data/mocks/mockQueries.json"

export const StepsOverview = () => {
	const { t } = useTranslation()
	const params = useParams()
	const searchParams = useSearchParams()
	const [data, setData] = useState({})
	const [activeStep, setActiveStep] = useState(null)

	const ageParam = searchParams[0].get("isAdult")
	const cityParam = searchParams[0].get("city")

	useEffect(() => {
		const categoryData = mockQueries.find((entry) => entry.type.endsWith(params.category))
		const mockData = categoryData?.topics?.find((topic) => topic.type.includes(params.topic))
		setData(mockData)
	}, [params.category, params.topic])

	return (
		<div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
			<div className='flex flex-col w-full gap-2 py-6'>
				<Headings heading={"h3"} title={
					t(`pages.procedurePage.procedures.${params.category}.stepNumber`) + ' ' + t(`pages.procedurePage.procedures.${params.category}.title`)
				} />
				<Text type="body-md" weight="bold" color="black">
					{t(`pages.procedurePage.topics.${params.topic}.title`)}
				</Text>
				<Text type="body-xs" weight="regular" color="regular">
					{t(`pages.procedurePage.topics.${params.topic}.description`)}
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
			</div>
			<div className='flex flex-col w-full gap-12 py-6'>
				{!activeStep && data && data.steps?.map((step) =>
					<ActionCard
						style={"h5"}
						title={step?.title}
						onClickHandler={() => setActiveStep(step)}
					/>
				)}
				{activeStep &&
					<StepCard
						title={activeStep?.title}
						description={activeStep?.answer}
						onClickHandler={() => setActiveStep(null)}
					/>
				}
			</div>
		</div>
	)
}
