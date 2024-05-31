
const Button = ({text, icon, ...rest}) => {
  return (
    <button {...rest} className="flex gap-2 items-center px-4 py-2 rounded-lg bg-slate-200 cursor-pointer hover:bg-slate-300 justify-center w-full" > 
      {icon && icon}
      <span>{text}</span>
    </button>
  )
};

export default Button
