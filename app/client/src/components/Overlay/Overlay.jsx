import classNames from 'classnames';

export const Overlay = ({ isActive, setIsActive, children }) => {
    const handleClick = () => {
        setIsActive(false)
    }
    return (
        <div className={classNames("absolute overflow-hidden w-full z-40 bg-modal-overlay/75 transition-all ease duration-500", {
            "max-h-[100vh] h-[100vh]": isActive, // using max-h values to enable transitions
            "max-h-0 h-0": !isActive
        })}
            onClick={handleClick}
            onKeyDown={(e) => { if (e.key === "Escape" || e.key === "Esc") { console.log("onKeyDown e", e); setIsActive(false) } }}
        >
            {children}
        </div>
    )
}