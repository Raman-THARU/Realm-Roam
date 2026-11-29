function RegionFilter({
    regions,
    activeRegion,
    setActiveRegion,
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">

      {regions.map((region) => (
        <button 
          key={region}
          onClick={() => setActiveRegion(region)}
          className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300
          ${
            activeRegion.toLowerCase() === region.toLowerCase()
              ? "border-black bg-black text-white shadow-md"
              : "border-gray-200 bg-white text-gray-800  hover:bg-gray-50"
          }`}
        >
          {region}
        </button> 
    ))}
    </div>
  );
}

export default RegionFilter;