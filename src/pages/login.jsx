import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { LogIn, UserPlus } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      toast.error(error.message);
      return;
    }

    const { data } = await supabase.auth.getSession();
    console.log("SESSION:", data.session);

    navigate("/dashboard");
  };
  const handleForgotPassword = async () => {

    if (!email) {
      toast.warning("Enter your email");
      return;
    }

    const { data, error } =
      await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

    console.log(data);
    console.log(error);

    if (error) {
      console.log(error);
      toast.error(error.message);
      return;
    }

    toast.success("Password reset email sent.");
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200">
      <div className="bg-white shadow-xl rounded-xl p-10 w-[450px]">
        <h1 className="text-3xl font-bold text-center">
          Vision AI
        </h1>

        <p className="text-center text-muted-foreground mb-6">
          Login to interact with AI.
        </p>

        <Input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-4"
        />

        <Input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mt-3"
        />
        <div className="flex justify-end mb-4">

          <button
            onClick={handleForgotPassword}
            className="text-sm text-primary hover:underline"
          >
            Forgot Password?
          </button>

        </div>
        <Button
          onClick={handleLogin}
          className="w-full mt-4"
        >
          <LogIn className="w-4 h-4 mr-2" />
          Login
        </Button>
        <p className="text-center text-sm mt-4">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-primary cursor-pointer hover:underline font-medium"
          >
            Create Account
          </span>
        </p>
      </div>
    </div>
  );
}