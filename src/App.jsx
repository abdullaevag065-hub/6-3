import { useState } from "react";
import { useUsersStore } from "./useUsersStore";
import "./App.css";


const initialState = {
  username: "",
  age: "",
  email: "",
};

export default function App() {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");

  const users = useUsersStore((store) => store.users);
  const addUser = useUsersStore((store) => store.addUser);
  const removeUser = useUsersStore((store) => store.removeUser);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username.trim() || !form.age.trim() || !form.email.trim()) {
      setError("Заполните все поля!");
      return;
    }

    if (form.username.trim().length < 2) {
      setError("Имя должно содержать минимум 2 символа");
      return;
    }

    const numAge = Number(form.age);
    if (numAge <= 0 || !Number.isInteger(numAge)) {
      setError("Возраст должен быть положительным целым числом");
      return;
    }

    if (!form.email.includes("@") || !form.email.includes(".")) {
      setError("Введите корректный email");
      return;
    }

    addUser({
      username: form.username.trim(),
      age: numAge,
      email: form.email.trim(),
    });
    setForm(initialState);
    setError("");
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="username"
          placeholder="Введите имя"
          onChange={onChange}
          value={form.username}
        />
        <input
          type="text"
          name="age"
          placeholder="Введите возраст"
          onChange={onChange}
          value={form.age}
        />
        <input
          type="text"
          name="email"
          placeholder="Введите email"
          onChange={onChange}
          value={form.email}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Создать пользователя</button>
      </form>

      <div className="list">
        {users.map((item) => {
          return (
            <div key={item.id} className="card">
              <div>
                <h3>
                  <strong>Имя: </strong>
                  {item.username}
                </h3>
                <p>
                  <strong>Возраст: </strong>
                  {item.age} лет
                </p>
                <p>
                  <strong>Email: </strong>
                  {item.email}
                </p>
              </div>
              <button
                className="delete-btn"
                onClick={() => removeUser(item.id)}
              >
                Удалить
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

