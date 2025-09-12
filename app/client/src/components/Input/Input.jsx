
import { useState } from "react"
import { Text } from "../Text/Text"

export const Input = ({ type = ["text", "radio", "search"], size = ["sm", "md"], label, text, data, onClickHandler, onBlurHandler, onKeyupHandler }) => {
    const [autoComplete, setAutoComplete] = useState([])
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

    const setInputValue = (value) => {
        const inputElement = document.getElementsByName(name)
        inputElement[0].value = value
        setAutoComplete([])
    }

    const onBlur = (e) => {
        setTimeout(() => {
            onBlurHandler(e)
            setAutoComplete()
        }, 100)
    }

    const classes = `w-full border-1 border-ash-gray rounded-full hover:cursor-pointer ${setPadding()}`

    return (
        <>
            {String(type) !== "radio" && (
                <div className="flex flex-col gap-2 relative">
                    {
                        label && (
                            <label htmlFor={name}>
                                <Text type="body-md" weight="bold" color="black">
                                    {label}
                                </Text>
                            </label>
                        )
                    }
                    <input
                        placeholder={text}
                        name={name}
                        id={name}
                        className={classes}
                        onClick={onClickHandler}
                        onKeyUp={(e) => setAutoComplete(onKeyupHandler(e.target.value))}
                        onBlur={(e) => onBlur(e)}
                    />
                    {Boolean(autoComplete?.length) &&
                        <div className="flex flex-col absolute top-full left-5 mt-1 w-fit  rounded-lg overflow-hidden border border-gray-200 bg-white shadow-lg z-50">
                            {autoComplete.map((entry, i) => {
                                return (
                                    <button
                                        key={entry + i}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            setInputValue(entry)
                                        }}
                                        className="w-full px-4 py-2 text-left transition-colors hover:bg-gray-100 hover:cursor-pointer"
                                    >
                                        <Text type="body-md" weight="regular" color="black">
                                            {entry}
                                        </Text>
                                    </button>
                                )
                            })}
                        </div>
                    }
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