import { Trans, useTranslation } from "react-i18next"
import { Button } from "../components/Button/Button"
import { Text } from "../components/Text/Text"
import { Headings } from "../components/Headings/Headings"
import { useLocation, useNavigate } from "react-router-dom"

export const Home = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation();

    const handleClick = (target) => {
        navigate(target, { state: { from: location } })
    }
    return (
        <div className='flex flex-1 min-h-[calc(100vh - 296px)] h-full flex-col w-full justify-between px-10 text-center bg-off-white'>
            <div className='flex flex-col w-full gap-2 py-6'>
                <Headings heading={"h2"} title={t("pages.landingPage.title")} />
                <Headings heading={"h3"} title={t("pages.landingPage.subtitle")} />
                <div className='flex flex-col gap-0'>
                    <Text type="body-xs" weight="regular" color="regular">
                        {t("pages.landingPage.description")}
                    </Text>
                    <Text type="body-xs" weight="bold" color="regular">
                        {t("pages.landingPage.descriptionBold")}
                    </Text>
                </div>
            </div>
            <div className='flex flex-col w-full gap-4 py-6'>
                <Button variant={"primary"} size={"md"} onClickHandler={() => handleClick("/help-request")}>
                    <Text type="body-md" weight="bold" color="white">
                        {t("pages.landingPage.buttons.start")}
                    </Text>
                </Button>
                <Button variant={"secondary"} size={"md"} onClickHandler={() => handleClick("/help")}>
                    <Text type="body-md" weight="regular" color="white">
                        {t("pages.landingPage.buttons.help")}
                    </Text>
                </Button>
                <Text type="body-xs" weight="regular" color="regular">
                    <Trans components={[<br />]}>
                        pages.landingPage.disclaimer
                    </Trans>
                </Text>
            </div>
        </div>
    )
}