import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { useState } from "react";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", form);

    // TODO:
    // API POST LOGIN
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* username */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            username
          </label>

          <div className="relative">
            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter your username"
              className="
                      w-full
                      h-12
                      pl-11
                      pr-4
                      rounded-xl
                      border
                      border-slate-300
                      outline-none
                      transition-all
                      focus:border-slate-900
                      focus:ring-4
                      focus:ring-slate-200
                    "
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium text-slate-700">
              Password
            </label>

            <button
              type="button"
              className="text-sm text-slate-500 hover:text-slate-900"
            >
              Forgot Password?
            </button>
          </div>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="
                      w-full
                      h-12
                      pl-11
                      pr-12
                      rounded-xl
                      border
                      border-slate-300
                      outline-none
                      transition-all
                      focus:border-slate-900
                      focus:ring-4
                      focus:ring-slate-200
                    "
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* REMEMBER */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input type="checkbox" className="rounded border-slate-300" />
            Remember me
          </label>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="
                  w-full
                  h-12
                  rounded-xl
                  bg-slate-900
                  text-white
                  font-medium
                  transition-all
                  hover:bg-slate-800
                  active:scale-[0.98]
                "
        >
          Sign In
        </button>
      </form>
    </>
  );
}
