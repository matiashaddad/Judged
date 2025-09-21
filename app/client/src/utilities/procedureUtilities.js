import { t } from "i18next"

export const setLegalStatus = (ageParam) => {
	let legalStatus = ""
	switch (ageParam) {
		case t("pages.helpRequestPage.inputs.age.yes"):
			legalStatus = t("pages.procedurePage.legalStatus.adult")
			break
		case t("pages.helpRequestPage.inputs.age.no"):
			legalStatus = t("pages.procedurePage.legalStatus.minor")
			break
		case t("pages.helpRequestPage.inputs.age.maybe"):
		default:
			legalStatus = t("pages.procedurePage.legalStatus.unknown")
			break
	}
	return legalStatus
}

export const setCity = (cityParam) => {
	if (!cityParam) return ""
	const cityStringArray = cityParam.split("_")
	const capitalized = cityStringArray
		.map(str => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase())
		.join(" ")
	return capitalized
}
