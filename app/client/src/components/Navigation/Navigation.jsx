import { useTranslation } from "react-i18next"
import classNames from 'classnames';
import { useLocation, useNavigate } from 'react-router-dom';
import { Headings } from "../Headings/Headings";
import { Overlay } from "../Overlay/Overlay";

export const Navigation = ({ isActive, setIsActive }) => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation();

    const handleClick = (target) => {
        navigate(target, { state: { from: location } })
        setIsActive(false)
    }
    return (
        <Overlay isActive={isActive} setIsActive={setIsActive}>
            <nav className="absolute p-6 overflow-hidden w-full z-50 bg-white transition-all ease duration-500">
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
        </Overlay>
    )
}