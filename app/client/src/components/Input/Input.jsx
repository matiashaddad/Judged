
import { Text } from "../Text/Text"

export const Input = ({ type = ["text", "radio", "search"], size = ["sm", "md"], label, text, data, onClickHandler, onBlurHandler, onKeydownHandler }) => {
    const name = String(label).replaceAll(" ", "-") + "-" + String(type)

    const setPadding = () => {
        switch (size) {
            case "sm":
                return "py-2 px-5"
            case "md":
            default:
                return "p-5"
        }
    }

    const renderText = (str) => {
        switch (size) {
            case "sm":
                return (
                    <Text type="body-xs" weight="regular" color="regular">
                        {str}
                    </Text>
                )
            case "md":
            default:
                return (
                    <Text type="body-md" weight="regular" color="black">
                        {str}
                    </Text>
                )
        }
    }

    const classes = `w-full border-1 border-ash-gray rounded-full hover:cursor-pointer ${setPadding()}`

    return (
        <>
            {String(type) !== "radio" && (
                <div className="flex flex-col gap-2">
                    {
                        label && (
                            <label htmlFor={name}>
                                <Text type="body-md" weight="bold" color="black">
                                    {label}
                                </Text>
                            </label>
                        )
                    }
                    <input placeholder={text} name={name} id={name} className={classes} onClick={onClickHandler} onKeyDown={onKeydownHandler} onBlur={onBlurHandler} />
                </div>
            )}
            {String(type) === "radio" && (
                <fieldset>
                    {label && (
                        <legend>
                            <Text type="body-md" weight="bold" color="black">
                                {label}
                            </Text>
                        </legend>
                    )}
                    {data && Boolean(data.length) && data.map((entry) => {
                        const value = String(entry).replaceAll(" ", "-")
                        return (
                            <div key={name + "-" + value}>
                                <input type="radio" id={value} className={classes} name={name} value={value} />
                                <label htmlFor={value}>
                                    {renderText(value)}
                                </label>
                            </div>
                        )
                    })
                    }
                </fieldset>
            )}
        </>

    )
}