export const Headings = ({ heading = ["h1", "h2", "h3", "h4", "h5", "special", "title"], title }) => {
    switch (heading) {
        case "h1":
            return <h1 className="font-[DMSans-bold] text-[50px] lg:text-[56px] text-pale-purple">{title}</h1>
        case "h2":
            return <h2 className="font-[DMSans-bold] text-3xl lg:text-4xl text-midnight-purple">{title}</h2>
        case "h3":
            return <h3 className="font-[DMSans-bold] text-[26px] lg:text-[32px] text-midnight-purple">{title}</h3>
        case "h4":
            return <h4 className="font-[DMSans-bold] text-[18px] lg:text-[22px] text-midnight-purple">{title}</h4>
        case "h5":
            return <h5 className="font-[DMSans-bold] text-[14px] lg:text-[18px] text-midnight-purple">{title}</h5>
        case "special":
            return <h3 className="font-[DMSans-bold] text-[22px] lg:text-[28px] text-midnight-purple">{title}</h3>
        case "title":
            return <h3 className="font-[DMSans-bold] text-xl lg:text-2xl text-midnight-purple">{title}</h3>
    }
}
