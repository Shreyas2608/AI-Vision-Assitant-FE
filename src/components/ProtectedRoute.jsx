import { Navigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }) {

    const [loading, setLoading] = useState(true);

    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {

        checkSession();

    }, []);

    async function checkSession() {

        const { data } = await supabase.auth.getSession();

        setAuthenticated(!!data.session);

        setLoading(false);

    }

    if (loading) {

        return (
            <div className="min-h-screen flex items-center justify-center">

                Checking Authentication...

            </div>
        );

    }

    if (!authenticated) {

        return <Navigate to="/" replace />;

    }

    return children;

}