const CategoryButton = ({ category, active = false, onClick }) => {
  return (
    <button 
      className={`ml-5 flex items-center gap-3 transition-all duration-300 ease-in-out hover:text-orange-500 ${
        active ? "text-orange-600 font-bold" : ""
      }`}
      onClick={() => onClick(category)}
    >
      {active && <i className="text-[2rem] bx bx-chevron-right"></i>}
      {category}
    </button>
  );
};

export default CategoryButton;