function FeatureCard({heading, text, badge}: {
  heading: String,
  text: String,
  badge: String | undefined,
}) {
  return (
    <div className="flex flex-col bg-[#31326F]/8 rounded-2xl px-6 pt-5 pb-6 gap-1">
      <div className="flex">{ badge ?
        <span className="bg-[#31326F]/10 text-[#31326F] rounded-full px-3 py-1 mb-1 text-xs font-semibold">{badge}</span> : null
      }</div>
      <p className="ts-purple font-bold text-left text-xl/8 tracking-tight">{heading}</p>
      <p className="text-black text-base/7 text-left tracking-tight">{text}</p>
    </div>
  )
}

export default FeatureCard
