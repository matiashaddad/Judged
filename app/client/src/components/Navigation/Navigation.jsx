import { useTranslation } from "react-i18next"
import classNames from 'classnames';

export const Navigation = ({ isActive }) => {
    const { t } = useTranslation()
    return (
        <nav className={classNames("absolute overflow-hidden w-full z-50 bg-white transition-all ease duration-300", {
            "max-h-70 h-fit": isActive, // using max-h values to enable transitions
            "max-h-0 ": !isActive
        })}>
            <menu className="flex flex-col h-full w-full items-center text-[28px] text-midnight-purple">
                <li><a href="procedures" className="">{t("components.header.procedures")}</a></li>
                <li><a href="help">{t("components.header.help")}</a></li>
                <li><a href="about">{t("components.header.about")}</a></li>
                <li><a href="contact">{t("components.header.contact")}</a></li>
            </menu>
        </nav>
    )
}