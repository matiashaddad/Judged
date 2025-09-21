import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useState } from "react"
import classNames from "classnames"

import judgedLogo from '../../assets/images/judged-logo.svg'
import arrow from '../../assets/images/arrow.svg'
import { Navigation } from "../Navigation/Navigation"
import { Headings } from "../Headings/Headings"

export const Header = () => {
    const { t } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation()
    const [isOpened, setIsOpened] = useState(false)
    const [hasHistory, setHasHistory] = useState(false)

    useEffect(() => {
        if (location.state?.from?.pathname && location.pathname !== "/") setHasHistory(true)
        else setHasHistory(false)
    }, [location.state, location.pathname])

    return (
        <header className="sticky top-0 bg-off-white z-50">
            <div className="w-full flex justify-between py-4 px-6">
                {hasHistory ? (
                    <button onClick={() => navigate(-1)} className="hover:cursor-pointer">
                        <img alt="Return arrow" src={arrow} className="h-5" />
                    </button>
                ) : (
                    <div className="w-5" />
                )
                }
                <span className="flex gap-4 items-center">
                    <img alt="Judged icon" src={judgedLogo} className="h-5" />
                    <Headings heading={"title"} title={t("name")} />
                </span>
                <button className="w-7 flex flex-col justify-center hover:cursor-pointer" onClick={() => setIsOpened(!isOpened)}>
                    <svg className="stroke-2 h-7 stroke-midnight-purple rounded">
                        <line x1="0" y1="4" x2="50" y2="4" className={classNames("transition-transform duration-300 ease", {
                            "-translate-y-[6px] rotate-45": isOpened
                        })} />
                        <line x1="0" y1="14" x2="50" y2="14" className={classNames("transition-transform duration-300 ease", {
                            "translate-x-[28px]": isOpened
                        })} />
                        <line x1="0" y1="24" x2="50" y2="24" className={classNames("transition-transform duration-250 ease", {
                            "-translate-x-[20px] translate-y-3.5 -rotate-45": isOpened
                        })} />
                    </svg>
                </button>
            </div>
            <Navigation isActive={isOpened} setIsActive={setIsOpened} />
        </header>
    )
}
