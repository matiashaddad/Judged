import { useTranslation } from "react-i18next"
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom"

import { Headings } from "../components/Headings/Headings"
import { Text } from "../components/Text/Text"
import { setCity, setLegalStatus } from "../utilities/procedureUtilities"

import mockQueries from "../data/mocks/mockQueries.json"
import { useEffect, useState } from "react"
import { ActionCard } from "../components/ActionCard/ActionCard"

export const ProcedureDetail = () => {
	const { t } = useTranslation()
	const params = useParams()
	const searchParams = useSearchParams()
	const [data, setData] = useState({})
	const navigate = useNavigate()
	const location = useLocation();

	const ageParam = searchParams[0].get("isAdult")
	const cityParam = searchParams[0].get("city")

	const handleClick = (target) => {
		navigate(target, { state: { from: location } })
	}

	useEffect(() => {
		const mockData = mockQueries.find((entry) => entry.type.endsWith(params.category))
		setData(mockData)
	}, [params.category])

	return (
		<div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
			<div className='flex flex-col w-full gap-2 py-6'>
				<Headings heading={"h3"} title={
					t(`pages.procedurePage.procedures.${params.category}.stepNumber`) + ' ' + t(`pages.procedurePage.procedures.${params.category}.title`)
				} />
				<Text type="body-xs" weight="regular" color="regular">
					{t("pages.procedurePage.procedures.description", { procedure: t(`pages.procedurePage.procedures.${params.category}.title`) })}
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
				{data && data.topics?.map((topic, index) => {
					const topicTypeArray = topic.type?.split(".")
					const iTopicType = topicTypeArray.length - 2
					const topicTypeParam = topicTypeArray[iTopicType]
					return (
						<ActionCard
							style={"h2"}
							step={"0" + (index + 1)}
							title={t(topic?.type)}
							description={t(topic?.description)}
							onClickHandler={() => handleClick(`/procedures/${params.category}/${topicTypeParam}?city=${cityParam}&isAdult=${ageParam}`)}
						/>
					)
				}
				)}
			</div>
		</div>
	)
}
