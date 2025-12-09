const IconButton = ({ onClick, children, isDestructive, isActive }) => {
  return (
    <button
      onClick={onClick}
      className={`
        p-4 rounded-full text-white transition-all duration-200 transform hover:scale-110 shadow-lg
        ${isDestructive || isActive 
            ? "bg-red-500 hover:bg-red-600 shadow-red-500/50" 
            : "bg-gray-700 hover:bg-gray-600"
        }
      `}
    >
      {children}
    </button>
  );
};

export default IconButton;