import { useForm } from "react-hook-form";

const UserForm = ({ addOn }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submit = (data) => {
    addOn(data);
    reset();
  };

  return (
    <form className="space-y-4" noValidate onSubmit={handleSubmit(submit)}>
      <div>
        <label className="mb-1 block font-medium" htmlFor="student-name">
          Name
        </label>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          id="student-name"
          placeholder="Enter name"
          {...register("name", {
            required: "Name is required",
            minLength: { value: 4, message: "Name must be at least 4 characters" },
          })}
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div>
        <label className="mb-1 block font-medium" htmlFor="student-email">
          Email
        </label>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          id="student-email"
          type="email"
          placeholder="Enter email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email address",
            },
          })}
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
      </div>

      <div>
        <label className="mb-1 block font-medium" htmlFor="student-age">
          Age
        </label>
        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
          id="student-age"
          type="number"
          min="18"
          max="80"
          placeholder="Enter age"
          {...register("age", {
            valueAsNumber: true,
            required: "Age is required",
            min: { value: 18, message: "Age must be at least 18" },
            max: { value: 80, message: "Age must be 80 or less" },
          })}
        />
        {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age.message}</p>}
      </div>

      <button
        className="rounded-lg bg-indigo-700 px-4 py-2 font-medium text-white hover:bg-indigo-800"
        type="submit"
      >
        Add student
      </button>
    </form>
  );
};

export default UserForm;
