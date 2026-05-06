function SectionHeader(
	{subheading, heading, description, className} : {
		subheading: String | undefined,
		heading: String,
		description: String | undefined,
		className: String
	}
) {
	return (
		<div className={`flex flex-col gap-4 ${className}`}>
			<div className="flex flex-col gap-2">
				{ subheading ? <h2 className={`text-sm uppercase font-bold text-white/50 tracking-widest`}>{subheading}</h2> : null }
				<h1 className={`text-4xl/11 tracking-tight font-bold text-white`}>{heading}</h1>
			</div>
			{ description ? <p className="text-base/7 tracking-tight text-white/70">{description}</p> : null }
		</div>
	)
}

export default SectionHeader