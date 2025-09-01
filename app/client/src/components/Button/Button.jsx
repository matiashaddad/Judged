export const Button = ({ type = ["primary", "secondary"], size = ["sm", "md", "lg"], onClickHandler, children }) => {

    const setColor = () => {
        switch (type) {
            case "primary":
                return "bg-midnight-purple"
            case "h2":
            default:
                return "bg-ash-purple"
        }
    }

    const setPadding = () => {
        switch (size) {
            case "sm":
                return "py-1 px-2"
            case "md":
                return "py-2 px-4"
            case "lg":
            default:
                return "p-4"
        }
    }

    const classes = `w-full rounded-full ${setColor()} ${setPadding()}`
    return (
        <button className={classes} onClick={onClickHandler}>
            {children}
        </button>
    )
}