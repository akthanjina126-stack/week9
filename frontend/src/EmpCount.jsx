
import React, { useState, useEffect } from "react";
import axios from "axios";

function EmpCount() {
    const [count, setCount] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("http://localhost:5000/api/persons/count")
            .then((response) => {
                setCount(response.data.totalDocuments);
            })
            .catch((error) => {
                console.log(error);
                setError("Failed to retrieve employee count");
            });
    }, []);

    return (
        <div>
            <h2>Total Employee Count</h2>

            {error ? (
                <p>{error}</p>
            ) : (
                <h1>{count === null ? "Loading..." : count}</h1>
            )}
        </div>
    );
}

export default EmpCount;
