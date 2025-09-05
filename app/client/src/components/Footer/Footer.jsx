import { useTranslation } from "react-i18next"

import judgedLogo from '../../assets/images/judged-logo.svg'

// TODO: replace Logo with correct footer img and remove translate style from image
export const Footer = () => {
    const { t } = useTranslation()

    return (
        <footer className="flex flex-col text-center p-4 items-center gap-4 bg-off-white">
            <img src={judgedLogo} alt="Judged icon" className="w-40 translate-x-1" />
            <nav>
                <menu>
                    <li>
                        <a href="help" className="text-sm text-midnight-purple underline">{t("components.footer.help")}</a>
                    </li>
                    <li>
                        <a href="legal" className="text-sm text-midnight-purple underline">{t("components.footer.disclaimer")}</a>
                    </li>
                </menu>
            </nav>
        </footer>
    )
}