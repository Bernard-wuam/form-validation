import { useState } from "react";
import FormInput from "./formcomponents/FormInput";

const HomePage = () => {
  const [value, setValue] = useState({
    username: "",
    email: "",
    password: "",
    comfirmPassword: "",
    birthdate: "",
  });

  const onChange = (e) => {
    console.log(JSON.stringify(e.target.value), " ....");
    console.log(e.target.value);
    setValue({ ...value, [e.target.name]: e.target.value });
  };

  const inputs = [
    {
      placeholder: "Name",
      label: "Name",
      errorMessage:
        "Usename should be between 3-16 character's and should'nt include any special character's.",
      type: "text",
      name: "username",
      id: 0,
      pattern: "^[A-Za-z0-9]{1,3}",
      required: true,
    },
    {
      placeholder: "Email",
      label: "Email",
      errorMessage: "email in not valid.",
      type: "email",
      name: "email",
      id: 1,
      required: true,
    },
    {
      placeholder: "Birth date",
      label: "Birth date",
      errorMessage: "",
      type: "date",
      name: "birthdate",
      id: 3,
      required: true,
    },
    {
      placeholder: "Password",
      label: "Passowrd",
      errorMessage:
        "Password should be atleast 8 character's and it should include atleast 1 number, 1 special character and letters.",
      type: "text",
      name: "password",
      pattern: `(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\\W_]).{8,20}`,
      id: 2,
      required: true,
    },

    {
      placeholder: "Confirm Password",
      label: "Confirm Passowrd",
      errorMessage: "Password don't match.",
      type: "password",
      name: "comfirmPassword",
      pattern: value.password,
      id: 4,
      inputType: "confirmPassword",
      required: true,
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <section className="h-screen w-screen bg-gray-200">
      <header className="bg-gray-800 py-2">
        <nav className="px-4">
          <ul className="text-white flex justify-between">
            <li>logo</li>
            <li>menu</li>
          </ul>
        </nav>
      </header>
      <main className=" h-full flex justify-center">
        <div
          className="bg-gray-800 h-fit w-3/12 mt-10 flex 
                    flex-col items-center py-6 px-6 gap-4">
          <h1 className="text-2xl text-white">Register</h1>
          <form
            action="#"
            onSubmit={handleSubmit}
            className="flex-1 w-full flex flex-col  gap-4 items-center">
            {inputs.map((e) => (
              <FormInput
                key={e.id}
                {...e}
                value={value[e.name]}
                onChange={onChange}
              />
            ))}
            <button
              type="submit"
              className="text-gray-900 w-full cursor-pointer  text-[18px] font-semibold
               bg-gray-50 px-8 hover:bg-gray-300 active:bg-amber-50 py-1 mt-3">
              Submit
            </button>
          </form>
        </div>
      </main>
    </section>
  );
};

export default HomePage;
