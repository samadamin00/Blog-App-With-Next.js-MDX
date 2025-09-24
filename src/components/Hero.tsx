interface HeroProps {
  title: string
  description?: string
}

const Hero: React.FC<HeroProps> = ({
  title = 'Resources Library',
  description = 'The most up to date comprehensive resources, templates, and strategies to assist you in navigating technical interviews effectively',
}) => {
  return (
    <div className="bg-gray-900">
      <div className="mx-auto max-w-3xl px-3 py-6 text-center md:py-11">
        <h1 className="text-3xl leading-tight font-semibold text-white md:text-[40px]">{title}</h1>
        {description && (
          <h2 className="mt-5 text-lg text-gray-300 md:font-medium">{description}</h2>
        )}
      </div>
    </div>
  )
}

export default Hero