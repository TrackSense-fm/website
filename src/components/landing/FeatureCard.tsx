function FeatureCard({heading, text, badge}: {
  heading: String,
  text: String,
  badge: String | undefined,
}) {
  return (
    <div className="flex flex-col bg-white/5 rounded-2xl px-6 pt-5 pb-6 gap-1">
      <div className="flex">{ badge ?
        <span className="bg-white/10 text-white/70 rounded-full px-3 py-1 mb-1 text-xs font-semibold">{badge}</span> : null
      }</div>
      <p className="text-white font-bold text-left text-xl/8 tracking-tight">{heading}</p>
      <p className="text-white/60 text-base/7 text-left tracking-tight">{text}</p>
    </div>
  )
}

export default FeatureCard
