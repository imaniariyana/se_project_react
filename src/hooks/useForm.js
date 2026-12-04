import { useState } from "react";

function useForm(inputValues) {
  const [values, setValues] = useState(inputValues);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues({
      ...values,
      [name]: value,
    });
  }

  return { values, handleChange };
}

export default useForm;