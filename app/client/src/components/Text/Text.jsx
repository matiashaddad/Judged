export const Text = ({
    type = ["body-md", "body-sm", "body-xs"],
    weight = ["regular", "semi-bold", "bold"],
    color = ["black", "dark", "regular", "white"],
    children
}) => {
    const setSize = () => {
        switch (type) {
            case "body-md":
                return "text-[14px] lg:text-[18px]"
            case "body-sm":
                return "text-[12px] lg:text-[16px]"
            case "body-xs":
            default:
                return "text-[10px] lg:text-[14px]"
        }
    }

    const setWeight = () => {
        switch (weight) {
            case "bold":
                return "font-[DMSans-bold]"
            case "semi-bold":
                return "font-[DMSans-semi-bold]"
            case "regular":
            default:
                return "font-[DMSans-regular]"
        }
    }

    const setColor = () => {
        switch (color) {
            case "white":
                return "text-white"
            case "regular":
                return "text-gray-purple"
            case "dark":
                return "text-twilight-purple"
            case "black":
            default:
                return "text-midnight-purple"
        }
    }

    const classes = `w-full ${setSize()} ${setColor()} ${setWeight()}`

    return (
        <p className={classes}>{children}</p>
    )
}