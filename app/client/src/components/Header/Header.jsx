import { useTranslation } from "react-i18next"
import judgedLogo from '../../assets/images/judged-logo.svg'

export const Header = () => {
    const { t } = useTranslation()

    return (
        <header>
            <div className="w-full flex justify-center gap-4 p-4">
                <img alt="Judged icon" src={judgedLogo} />
                <h3 className="text-2xl font-[DMSans-bold] text-[#5D5A88]">
                    {t("name")}
                </h3>
            </div>
        </header>)
}