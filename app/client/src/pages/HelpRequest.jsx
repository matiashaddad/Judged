
import { useTranslation } from "react-i18next"
import { Button } from "../components/Button/Button"
import { Text } from "../components/Text/Text"
import { Headings } from "../components/Headings/Headings"
import { Input } from "../components/Input/Input"
import floridaCities from "../data/cities/florida-cities.json"
import { RequestModal } from "../components/RequestModal/RequestModal"
import { useState } from "react"

const AGE_OPTIONS = [
	"pages.helpRequestPage.inputs.age.yes",
	"pages.helpRequestPage.inputs.age.no",
	"pages.helpRequestPage.inputs.age.maybe"
]

export const HelpRequest = () => {
    const { t } = useTranslation()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [city, setCity] = useState("")
    const [isAdult, setIsAdult] = useState("Yes")

    const autocompleteCities = (input) => {
        if (input == '') {
            return;
        }
        let reg = new RegExp("^" + input.toLowerCase() + ".+")
        const value = floridaCities.filter((term) => {
            if (term.toLowerCase().match(reg)) {
                return term.toLowerCase().split(input.toLowerCase())[1]
            }
        });
        return value.slice(0, 5)
    }

    return (
        <>
            <div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
                <div className='flex flex-col w-full gap-2 py-6'>
                    <Headings heading={"h2"} title={t("pages.helpRequestPage.title")} />
                    <Text type="body-sm" weight="bold" color="regular">
                        {t("pages.helpRequestPage.subtitle")}
                    </Text>
                    <Text type="body-xs" weight="regular" color="regular">
                        {t("pages.helpRequestPage.description")}
                    </Text>
                </div>
                <form
                    className='flex flex-col w-full gap-4 py-6'
                    autoComplete="off"
                    onSubmit={(e) => {
                        e.preventDefault()
                        setIsSubmitting(true)
                    }}>
                    <Input
                        type={"text"}
                        size={"md"}
                        label={t("pages.helpRequestPage.inputs.location.title")}
                        text={t("pages.helpRequestPage.inputs.location.placeholder")}
                        onKeyupHandler={autocompleteCities}
                        data={floridaCities}
                        onBlurHandler={(e) => {
                            setCity(e.target.value)
                        }}
                    />
                    <Input
                        type={"radio"}
                        size={"md"}
                        label={t("pages.helpRequestPage.inputs.age.title")}
                        data={AGE_OPTIONS} 
                        onClickHandler={(value) => {
                            setIsAdult(value)
                        }}
                    />
                    <div className="mt-16">
                        <Button variant={"primary"} size={"lg"} type="submit" disabled={!city.length || !isAdult.length}>
                            <Text type="body-md" weight="bold" color="white">
                                {t("pages.helpRequestPage.buttons.submit")}
                            </Text>
                        </Button>
                    </div>
                </form>
            </div >
            <RequestModal city={city} isAdult={isAdult} isActive={isSubmitting} setIsActive={setIsSubmitting} />
        </>
    )
}
