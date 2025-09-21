
import { useState } from "react"
import { useTranslation } from "react-i18next"
import classNames from "classnames"

import { Text } from "../Text/Text"

export const Input = ({ type = ["text", "radio", "search"], size = ["sm", "md"], label, text, data, onClickHandler, onBlurHandler, onKeyupHandler }) => {
	const { t } = useTranslation()
    const [autoComplete, setAutoComplete] = useState([])
    const name = String(label).replaceAll(" ", "-") + "-" + String(type)
    const [open, setOpen] = useState(false)
    const [selectedLabel, setSelectedLabel] = useState(data[0])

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
                    <Text type="body-xs" weight="regular" color="regular" hover>
                        {t(str)}
                    </Text>
                )
            case "md":
            default:
                return (
                    <Text type="body-md" weight="regular" color="black" hover>
                        {t(str)}
                    </Text>
                )
        }
    }

    const renderRadioInput = (value) => {
        return (
            <div
                key={name + "-" + value}
                className="flex items-center gap-2 py-2 hover:bg-twilight-purple transition-colors duration-300 hover:cursor-pointer"
            >
                <input
                    type="radio"
                    id={value}
                    name={name}
                    value={value}
                    onClick={() => {
                        setOpen(!open);
                        setSelectedLabel(value)
						onClickHandler(value)
                    }}
                    className="hidden"
                />
                <label
                    htmlFor={value}
                    className="flex-1 cursor-pointer"
                >
                    {renderText(value)}
                </label>
            </div>
        )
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

    const classes = `w-full flex justify-between items-center border-1 border-ash-gray rounded-full hover:cursor-pointer focus:outline focus:outline-twilight-purple ${setPadding()}`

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
                        <div className="flex flex-col absolute top-full left-5 mt-1 w-fit rounded-lg overflow-hidden border border-gray-200 bg-white shadow-lg z-50">
                            {autoComplete.map((entry, i) => {
                                return (
                                    <button
                                        key={entry + i}
                                        onClick={(e) => {
                                            e.preventDefault()
                                            setInputValue(entry)
                                        }}
                                        className="transition-colors duration-300 w-full px-4 py-2 text-left hover:bg-twilight-purple hover:cursor-pointer group"
                                    >
                                        <Text type="body-md" weight="regular" color="black" hover>
                                            {t(entry)}
                                        </Text>
                                    </button>
                                )
                            })}
                        </div>
                    }
                </div>
            )}
            {String(type) === "radio" && (
                <div className="flex flex-col gap-2 relative">
                    {label && (
                        <Text type="body-md" weight="bold" color="black"> {label} </Text>
                    )}
                    <button
                        type="button"
                        className={classNames(classes, {
                            "outline-1 outline-twilight-purple": open
                        })}
                        onClick={() => setOpen(!open)}
                    >
                        <span>{t(selectedLabel)}</span>
                        <svg
                            className={`w-4 h-4 transition-transform duration-200 ${open ? "-scale-y-100" : "scale-y-100"}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>

                    {open && (
                        <fieldset className="absolute top-full left-0 mt-2 w-full rounded-2xl overflow-hidden bg-white shadow-lg z-50">
                            {renderRadioInput(String(selectedLabel).replaceAll(" ", "-"))}
                            {data?.length > 0 &&
                                data.map((entry) => {
                                    if (entry === selectedLabel) return
                                    const value = String(entry).replaceAll(" ", "-")
                                    return renderRadioInput(value)
                                })
                            }
                        </fieldset>
                    )}
                </div>

            )}
        </>

    )
}
