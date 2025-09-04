export const Button = ({ variant = ["primary", "secondary"], size = ["sm", "md", "lg"], type, onClickHandler, children }) => {

    const setColor = () => {
        switch (variant) {
            case "primary":
                return "bg-midnight-purple hover:bg-midnight-purple/85 hover:border-midnight-purple"
            case "h2":
            default:
                return "bg-ash-purple hover:bg-ash-purple/85 hover:border-ash-purple"
        }
    }

    const setPadding = () => {
        switch (size) {
            case "sm":
                return "py-0.5 px-2"
            case "md":
                return "py-2 px-4"
            case "lg":
            default:
                return "p-4"
        }
    }

    const classes = `w-full transition-all duration-200 ease border-3 border-transparent rounded-full hover:cursor-pointer ${setColor()} ${setPadding()}`
    return (
        <button className={classes} onClick={onClickHandler} type={type}>
            {children}
        </button>
    )
}