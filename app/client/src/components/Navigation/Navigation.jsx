import { useTranslation } from "react-i18next"
import classNames from 'classnames';
import { useLocation, useNavigate } from 'react-router-dom';
import { Headings } from "../Headings/Headings";

export const Navigation = ({ isActive, setIsActive }) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation();

    const handleClick = (target) => {
        navigate(target, { state: { from: location } })
        setIsActive(false)
    }
    return (
        <nav className={classNames("absolute overflow-hidden w-full z-50 bg-white transition-all ease duration-300", {
            "max-h-70 h-fit": isActive, // using max-h values to enable transitions
            "max-h-0 ": !isActive
        })}>
            <menu className="flex flex-col h-full w-full items-center">
                <li>
                    <button className="hover:cursor-pointer" onClick={() => handleClick("/")}>
                        <Headings heading={"special"} title={t("components.header.home")} />
                    </button>
                </li>
                <li>
                    <button className="hover:cursor-pointer" onClick={() => handleClick("/procedures")}>
                        <Headings heading={"special"} title={t("components.header.procedures")} />
                    </button>
                </li>
                <li>
                    <button className="hover:cursor-pointer" onClick={() => handleClick("/help")}>
                        <Headings heading={"special"} title={t("components.header.help")} />
                    </button>
                </li>
                <li>
                    <button className="hover:cursor-pointer" onClick={() => handleClick("/about")}>
                        <Headings heading={"special"} title={t("components.header.about")} />
                    </button>
                </li>
                <li>
                    <button className="hover:cursor-pointer" onClick={() => handleClick("/contact")}>
                        <Headings heading={"special"} title={t("components.header.contact")} />
                    </button>
                </li>
            </menu>
        </nav>
    )
}