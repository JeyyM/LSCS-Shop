const RatingButton = ({ starCount, active = false, onClick }) => {
  // USED AI, Was doing stars in a less efficient way. This just puts the number of filled stars
    const setStars = () => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= starCount) {
        stars.push(<i key={i} className="bx bxs-star text-orange-300"></i>);
      } else {
        stars.push(<i key={i} className="bx bx-star text-gray-300"></i>);
      }
    }
    return stars;
  };

  return (
    <button 
      className={`flex items-center gap-2 p-2 rounded text-sm text-[1.5rem] transition-all duration-300 ease-in-out hover:bg-orange-50 ${
        active ? "border-2 border-orange-600 bg-orange-50" : "border-2 border-transparent"
      }`}
      onClick={() => onClick(active ? null : starCount)}
    >
      <div className="flex">
        {setStars()}
      </div>
      <span>& Up</span>
    </button>
  );
};

export default RatingButton;