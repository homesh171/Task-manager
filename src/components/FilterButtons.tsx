type Filter = "all" | "active" | "completed";

interface Props {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}

function FilterButtons({ filter, setFilter }: Props) {
  const filters: Filter[] = ["all", "active", "completed"];

  return (
    <div className="my-6 flex justify-center gap-3">
      {filters.map((item) => (
        <button
          key={item}
          onClick={() => setFilter(item)}
          className={`rounded-lg px-4 py-2 font-medium transition ${
            filter === item
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;