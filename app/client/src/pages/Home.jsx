import { Trans, useTranslation } from "react-i18next"
import { Button } from "../components/Button/Button"
import { Text } from "../components/Text/Text"
import { Headings } from "../components/Headings/Headings"

export const Home = () => {
    const { t } = useTranslation()

    return (
        <div className='flex flex-1 h-[calc(100vh - 296px)] flex-col w-full justify-between px-6 text-center'>
            <div className='flex flex-col w-full gap-2 py-6'>
                <Headings heading={"h2"} title={t("pages.landingPage.title")} />
                <Headings heading={"h3"} title={t("pages.landingPage.subtitle")} />
                <div className='flex flex-col gap-0'>
                    <Text type="body-sm" weight="regular" color="regular">
                        {t("pages.landingPage.description")}
                    </Text>
                    <Text type="body-sm" weight="bold" color="regular">
                        {t("pages.landingPage.descriptionBold")}
                    </Text>
                </div>
            </div>
            <div className='flex flex-col w-full gap-4 py-6'>
                <Button type={"primary"} size={"md"}>
                    <Text type="body-md" weight="bold" color="white">
                        {t("pages.landingPage.buttons.start")}
                    </Text>
                </Button>
                <Button type={"secondary"} size={"md"}>
                    <Text type="body-md" weight="regular" color="white">
                        {t("pages.landingPage.buttons.help")}
                    </Text>
                </Button>
                <Text type="body-sm" weight="regular" color="regular">
                    <Trans components={[<br />]}>
                        pages.landingPage.disclaimer
                    </Trans>
                </Text>
            </div>
        </div>
    )
}