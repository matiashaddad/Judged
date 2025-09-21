import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from 'react-router-dom';
import { Headings } from "../Headings/Headings";
import { Overlay } from "../Overlay/Overlay";
import { Text } from "../Text/Text";
import { Button } from "../Button/Button";
import { useEffect, useState } from "react";

export const RequestModal = ({ city, isAdult, isActive, setIsActive }) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation();
	const [ageParam, setAgeParam] = useState()
	const [cityParam, setCityParam] = useState()

	useEffect(() => {
		const translationArray = isAdult.split(".")
		const iFinalEntry = translationArray.length - 1
		setAgeParam(translationArray[iFinalEntry])
	}, [isAdult])

	useEffect(() => {
		const cityString = city.toLowerCase().replace(" ", "_")
		setCityParam(cityString)
	}, [city])

    const handleSubmit = () => {
        navigate(`/procedures?city=${cityParam}&isAdult=${ageParam}`, { state: { from: location } })
        setIsActive(false)
    }
    return (
        <Overlay isActive={isActive} setIsActive={setIsActive} type={"fade"}>
            {isActive &&
                <dialog className="min-w-[300px] transition-all duration-300 flex flex-col gap-4 fixed top-[50%] left-[50%] -translate-[50%] bg-white p-6 rounded-2xl border-4 border-midnight-purple text-center">
                    <Headings heading={"h4"} title={t("pages.helpRequestPage.popup.title")} />
                    <Text type="body-md" weight="regular" color="black">
                        {t("pages.helpRequestPage.popup.description")}
                    </Text>
                    <ul className="flex flex-col gap-0">
                        <li>
                            <Text type="body-md" weight="bold" color="black">
                                {t("pages.helpRequestPage.popup.location", { location: city })}
                            </Text>
                        </li>
                        <li>
                            <Text type="body-md" weight="bold" color="black">
                                {t("pages.helpRequestPage.popup.age", { isAdult: t(isAdult) })}
                            </Text>
                        </li>
                    </ul>
                    <Text type="body-md" weight="regular" color="black">
                        {t("pages.helpRequestPage.popup.question")}
                    </Text>
                    <Button variant={"primary"} size={"md"} onClickHandler={handleSubmit}>
                        <Text type="body-md" weight="bold" color="white">
                            {t("pages.helpRequestPage.popup.buttons.confirm")}
                        </Text>
                    </Button>
                    <Button variant={"secondary"} size={"md"} type="submit">
                        <Text type="body-md" weight="bold" color="white">
                            {t("pages.helpRequestPage.popup.buttons.edit")}
                        </Text>
                    </Button>
                </dialog>
            }
        </Overlay>
    )
}
