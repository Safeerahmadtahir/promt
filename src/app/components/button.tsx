interface Props {
  children: React.ReactNode;
  onClick?: () => void;
}

const Button = ({ children, onClick }: Props) => (
  <button
    onClick={onClick}
    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
  >
    {children}
  </button>
);

export default Button;
