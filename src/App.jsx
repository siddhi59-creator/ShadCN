import { useState } from "react";

/* ================= SHADCN-LIKE UI COMPONENTS ================= */

function Card({ children }) {
  return <div className="rounded-xl border bg-white shadow-sm">{children}</div>;
}

function CardHeader({ children }) {
  return <div className="border-b p-4 font-semibold">{children}</div>;
}

function CardContent({ children }) {
  return <div className="p-4 space-y-4">{children}</div>;
}

function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800"
    >
      {children}
    </button>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-black"
    />
  );
}

function Checkbox({ checked, onChange }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="h-4 w-4"
    />
  );
}

/* ================= FEEDBACK FORM ================= */

function FeedbackForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    feedback: "",
  });
  const [submitted, setSubmitted] = useState(null);

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>Feedback Form</CardHeader>
      <CardContent>
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <Input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <Textarea
          placeholder="Your Feedback"
          value={form.feedback}
          onChange={(e) =>
            setForm({ ...form, feedback: e.target.value })
          }
        />
        <Button
          onClick={() => {
            setSubmitted(form);
            setForm({ name: "", email: "", feedback: "" });
          }}
        >
          Submit
        </Button>

        {submitted && (
          <div className="bg-gray-100 p-3 rounded text-sm">
            <p><b>Name:</b> {submitted.name}</p>
            <p><b>Email:</b> {submitted.email}</p>
            <p><b>Feedback:</b> {submitted.feedback}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

/* ================= IMAGE SLIDESHOW ================= */

function ImageSlideshow() {
  const images = [
    "https://via.placeholder.com/400x200?text=Image+1",
    "https://via.placeholder.com/400x200?text=Image+2",
    "https://via.placeholder.com/400x200?text=Image+3",
  ];
  const [index, setIndex] = useState(0);

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>Image Slideshow</CardHeader>
      <CardContent className="text-center">
        <img src={images[index]} className="mx-auto rounded" />
        <div className="flex justify-between">
          <Button onClick={() => setIndex((index + 2) % 3)}>Previous</Button>
          <Button onClick={() => setIndex((index + 1) % 3)}>Next</Button>
        </div>
      </CardContent>
    </Card>
  );
}

/* ================= TODO LIST ================= */

function TodoApp() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  return (
    <Card className="max-w-xl mx-auto">
      <CardHeader>Todo List</CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            placeholder="Add todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <Button
            onClick={() => {
              if (!todo.trim()) return;
              setTodos([...todos, { text: todo, done: false }]);
              setTodo("");
            }}
          >
            Add
          </Button>
        </div>

        {todos.map((t, i) => (
          <div key={i} className="flex items-center gap-2">
            <Checkbox
              checked={t.done}
              onChange={() => {
                const copy = [...todos];
                copy[i].done = !copy[i].done;
                setTodos(copy);
              }}
            />
            <span className={t.done ? "line-through text-gray-500" : ""}>
              {t.text}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

/* ================= MAIN APP ================= */

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-10">
      <h1 className="text-3xl font-bold text-center">
        shadcn/ui Mini Apps
      </h1>

      <FeedbackForm />
      <ImageSlideshow />
      <TodoApp />
    </div>
  );
}
