import { useState } from "react";
import AuthLayout from "../components/AuthLayout";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    
<AuthLayout title ="Welcome back...">
  <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="d-flex justify-content-end">
              <button type="button" className="btn btn-link mt-3">
                {" "}
                Forgot password?
              </button>
            </div>
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>

          <div className="d-flex align-items-center my-3">
            <hr className="flex-grow-1" />
            <span className="px-2 text-muted">OR</span>
            <hr className="flex-grow-1" />
          </div>

          <button type="button" className="btn btn-outline-secondary w-100">
            Sign up for an account
          </button>
        </form>
      
</AuthLayout>
        
    
  );
}

export default Login;
