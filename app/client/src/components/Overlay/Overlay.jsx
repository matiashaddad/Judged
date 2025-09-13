import classNames from 'classnames';
import { useEffect, useState } from 'react';

export const Overlay = ({ isActive, setIsActive, type = ["fade", "slide"], children }) => {
    const [show, setShow] = useState(false)

    const handleClick = () => {
        setIsActive(false)
    }

    // on mount, setShow to true after a small delay
    useEffect(() => {
        if (isActive) setTimeout(() => setShow(true), 100)
        else setShow(false)
    }, [isActive])
    return (
        isActive && (
            <div className={classNames("absolute overflow-hidden w-full z-40 bg-modal-overlay/75 transition-all ease duration-500", {
                "top-16 max-h-[100vh] h-[100vh]": show && type === "slide", // using max-h values to enable transitions
                "top-16 max-h-0 h-0": !show && type === "slide",
                "top-0 h-[100vh] opacity-100": show && type === "fade",
                "top-0 h-[100vh] opacity-0": !show && type === "fade"
            })}
                onClick={
                    () => {
                        setShow(false);
                        setTimeout(() => handleClick(), 500)
                    }}
                onKeyDown={
                    (e) => {
                        if (e.key === "Escape" || e.key === "Esc") {
                            () => {
                                setShow(false);
                                setTimeout(() => setIsActive(false), 500)
                            }
                        }
                    }}
            >
                {children}
            </div >
        )
    )
}