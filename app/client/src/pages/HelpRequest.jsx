
import { useTranslation } from "react-i18next"
import { Button } from "../components/Button/Button"
import { Text } from "../components/Text/Text"
import { Headings } from "../components/Headings/Headings"
import { Input } from "../components/Input/Input"
import usCities from "../data/cities/us-cities.json"

// TODO: implement form using inputs
// TODO: implement onClick
export const HelpRequest = () => {
    const { t } = useTranslation()

    return <div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
        <div className='flex flex-col w-full gap-2 py-6'>
            <Headings heading={"h2"} title={t("pages.helpRequestPage.title")} />
            <Text type="body-sm" weight="bold" color="regular">
                {t("pages.helpRequestPage.subtitle")}
            </Text>
            <Text type="body-xs" weight="regular" color="regular">
                {t("pages.helpRequestPage.description")}
            </Text>
        </div>
        <div className='flex flex-col w-full gap-4 py-6'>
            <Input type={"text"} size={"md"} label={t("pages.helpRequestPage.inputs.location.title")} text={t("pages.helpRequestPage.inputs.location.placeholder")} data={usCities} />
            <Input type={"radio"} size={"md"} label={t("pages.helpRequestPage.inputs.age.title")} data={["Yes", "No", "Maybe"]} />
            <Button type={"primary"} size={"md"} onClickHandler={() => console.log("Help Request submitted")}>
                <Text type="body-md" weight="bold" color="white">
                    {t("pages.helpRequestPage.buttons.submit")}
                </Text>
            </Button>
        </div>
    </div>
}