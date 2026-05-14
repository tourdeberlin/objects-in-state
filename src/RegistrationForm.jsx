import { useState, useId } from "react";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    city: "",
  });

  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const ageId = useId();
  const cityId = useId();

  function handleSubmit(e) {
    e.preventDefault();
    console.log(
      `Данные формы: ${formData.name}, ${formData.email}, ${formData.password}, ${formData.age}, ${formData.city}`,
    );
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div>
      <h2>Расширенная форма регистрации</h2>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          width: "200px",
        }}
        onSubmit={handleSubmit}
      >
        <label htmlFor={nameId}>Имя: </label>
        <input
          name="name"
          type="text"
          id={nameId}
          value={formData.name}
          onChange={handleChange}
          style={{ marginBottom: "20px" }}
        />

        <label htmlFor={emailId}>Email: </label>
        <input
          name="email"
          type="email"
          id={emailId}
          value={formData.email}
          onChange={handleChange}
          style={{ marginBottom: "20px" }}
        />

        <label htmlFor={passwordId}>Пароль: </label>
        <input
          name="password"
          type="password"
          id={passwordId}
          value={formData.password}
          onChange={handleChange}
          style={{ marginBottom: "20px" }}
        />

        <label htmlFor={ageId}>Возраст: </label>
        <input
          name="age"
          type="number"
          id={ageId}
          value={formData.age}
          onChange={handleChange}
          style={{ marginBottom: "20px" }}
        />

        <label htmlFor={cityId}>Город: </label>
        <input
          name="city"
          type="text"
          id={cityId}
          value={formData.city}
          onChange={handleChange}
          style={{ marginBottom: "20px" }}
        />
        <button type="submit">Отправить</button>
      </form>
    </div>
  );
};

export default RegistrationForm;
