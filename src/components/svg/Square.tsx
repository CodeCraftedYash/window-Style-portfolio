const Square = () => {
  return (
    <div className="w-full h-full"> {/* Ensures parent container dictates the size */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100" /* 1:1 Aspect Ratio Square */
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none" /* Allows lines to stretch completely to the edges */
      >
        <rect width="100%" height="100%" fill="white" />
        <path
          d="
            M0 20 H100 
            M0 40 H100 
            M0 60 H100 
            M0 80 H100
          "
          stroke="black"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};

export default Square;