import { ArrowRight } from "lucide-react";

function DestinationCard({ destination }) {
  return (
    <div className='group relative h-[420px] w-full overflow-hidden rounded-xl bg-gray-300 sm:h-[450px] lg:h-[420px]'>

        {/* Background Image */}

        <img 
        src={destination.image} 
        alt={destination.name} 
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />        

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10">

            {/* Destination ID */}

            <div className="absolute left-3 top-3 rounded-full border border-white/20 bg-white/20 px-3 py-2 text-[11px] font-medium text-white backdrop-blur-md sm:left-4 sm:top-4 sm:px-4 sm:text-xs">
                {destination.count} Curated Destinations
            </div>

            {/* Card Content */}

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-6">

                {/* Destination Name */}

                <h2 className="mb-2 text-xl font-bold text-white sm:text-2xl lg:text-2xl">
                    {destination.name}
                </h2>

                {/* Description */}

                <p className="mb-4 text-xs leading-relaxed text-white/90 sm:mb-5 sm:text-sm">
                    {destination.description}
                </p>

                {/* Tags and Arrow */}
                
                <div className="flex items-center justify-between gap-2">

                    {/* Tags */}

                    <div className="flex flex-wrap gap-2">
                        {destination.tags.map((tag,index) => (
                        <span key={`${destination.id}-${tag}-${index}`}
                        className="rounded-full border border-white/20 bg-white/20 px-3 py-2 text-[10px] text-white backdrop-blur-md sm:px-4 sm:text-xs">
                            {tag}
                        </span>
                        ))}
                    </div>

                    <button
                        aria-label={`Explore ${destination.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black sm:h-9 sm:w-9">
                        <ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
}

export default DestinationCard;