type Filter = "all" | "active" | "completed";

interface Props {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

function FilterButtons({ filter, setFilter }: Props) {
  const filters: Filter[] = ["all", "active", "completed"];

  return (
    <div className="my-6 flex flex-wrap justify-center gap-3">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`min-w-[110px] rounded-xl px-5 py-2.5 text-sm font-semibold capitalize transition-all duration-300 ${
            filter === item
              ? "bg-blue-600 text-white shadow-lg shadow-blue-300/40"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;