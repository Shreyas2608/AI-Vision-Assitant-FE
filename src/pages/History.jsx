import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function History() {

    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetchHistory();
    }, []);

    async function fetchHistory() {

        const {
            data: { user },
        } = await supabase.auth.getUser();

        const { data, error } = await supabase
            .from("analyses")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        if (error) {
            console.error(error);
            return;
        }

        setHistory(data);
    }

    return (

        <div className="p-10">

            <h1 className="text-3xl font-bold mb-6">
                Analysis History
            </h1>

            {history.map((item) => (

                <div
                    key={item.id}
                    className="border rounded-lg p-5 mb-5 shadow"
                >

                    <img
                        src={item.image_url}
                        className="w-40 rounded mb-4"
                    />

                    <p>
                        <strong>Question:</strong>
                        {" "}
                        {item.question}
                    </p>

                    <p className="mt-2">
                        <strong>Engine:</strong>
                        {" "}
                        {item.engine}
                    </p>

                    <p className="mt-2">
                        <strong>Response:</strong>
                    </p>

                    <p>{item.response}</p>

                </div>

            ))}

        </div>

    );
}