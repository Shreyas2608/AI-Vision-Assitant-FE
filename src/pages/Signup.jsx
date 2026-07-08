import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { UserPlus } from "lucide-react";

export default function Signup() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSignup = async () => {

        if (!email || !password || !confirmPassword) {

            toast.warning("Please fill all fields.");

            return;

        }

        if (password !== confirmPassword) {

            toast.error("Passwords do not match.");

            return;

        }

        const { data, error } = await supabase.auth.signUp({

            email,

            password,

        });

        if (error) {

            toast.error(error.message);

            return;

        }

        if (data.user) {

            const { error: profileError } = await supabase

                .from("profiles")

                .insert({

                    id: data.user.id,

                    full_name: "",

                });

            if (profileError) {

                console.error(profileError);

            }

        }

        toast.success("Account created successfully!");

        navigate("/");

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200">

            <div className="bg-white shadow-xl rounded-xl p-10 w-[450px]">
                <h1 className="text-3xl font-bold text-center">

                    Vision AI

                </h1>

                <h2 className="text-xl font-semibold mt-6 text-center">

                    Create your Account 🚀

                </h2>

                <p className="text-center text-muted-foreground mb-6">

                    Start using Vision AI Assistant today.

                </p>

                <Input

                    placeholder="Email"

                    value={email}

                    onChange={(e) => setEmail(e.target.value)}

                />

                <div className="mt-3" />

                <Input

                    placeholder="Password"

                    type="password"

                    value={password}

                    onChange={(e) => setPassword(e.target.value)}

                />

                <div className="mt-3" />

                <Input

                    placeholder="Confirm Password"

                    type="password"

                    value={confirmPassword}

                    onChange={(e) => setConfirmPassword(e.target.value)}

                />

                <Button

                    onClick={handleSignup}

                    className="w-full mt-6"

                >

                    <UserPlus className="w-4 h-4 mr-2" />

                    Create Account

                </Button>

                <p className="text-center text-sm mt-4">

                    Already have an account?{" "}

                    <span

                        className="text-primary cursor-pointer hover:underline font-medium"

                        onClick={() => navigate("/")}

                    >

                        Login

                    </span>

                </p>

            </div>

        </div>

    );

}