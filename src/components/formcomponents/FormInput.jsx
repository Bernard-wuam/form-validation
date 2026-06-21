const FormInput = (props) => {
  const { id, onChange, required, inputType, errorMessage, label, ...inputs } =
    props;
  console.log(inputs);
  const inputFor = `input_${id}`;
  return (
    <div className="flex w-full flex-col gap-2">
      <label
        className="text-gray-50 text-base hover:cursor-pointer font-semibold font-sq"
        htmlFor={inputFor}>
        {label}
      </label>
      <input
        id={inputFor}
        {...inputs}
        className="peer h-8 w-full bg-gray-50 py-2 px-3 mt-2 
        outline-none focus:border-2 valid:border-green-300 invalid:border-red-400"
        onChange={onChange}
        required
      />

      <span className="hidden peer-invalid:block text-xs text-red-400">
        {errorMessage}
      </span>
    </div>
  );
};

export default FormInput;
