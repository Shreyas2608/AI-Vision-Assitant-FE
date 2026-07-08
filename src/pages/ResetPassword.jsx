import { useState } from "react";
import { supabase } from "../lib/supabase";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function ResetPassword() {

    const navigate = useNavigate();

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const handleResetPassword = async () => {

        if (!password || !confirmPassword) {
            toast.warning("Please fill all fields.");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            toast.warning("Password should be at least 6 characters.");
            return;
        }

        const { error } = await supabase.auth.updateUser({
            password,
        });

        if (error) {
            toast.error(error.message);
            return;
        }

        toast.success("Password updated successfully.");

        navigate("/");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200">

            <div className="bg-white shadow-xl rounded-xl p-10 w-[450px]">
                <h1 className="text-3xl font-bold text-center">
                    Reset Password
                </h1>

                <p className="text-center text-muted-foreground mt-2 mb-6">
                    Enter your new password.
                </p>

                <Input
                    placeholder="New Password"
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
                    onClick={handleResetPassword}
                    className="w-full mt-6"
                >
                    Update Password
                </Button>

            </div>

        </div>
    );
}