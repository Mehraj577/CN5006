import { useState, useEffect } from "react";

function EmployeeCount() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        fetch("http://localhost:5000/api/persons/count")
            .then(response => response.json())
            .then(data => setCount(data.totalDocuments))
            .catch(error => console.error(error));
    }, []);

    return (
        <div>
            <h2>Total Employees: {count}</h2>
        </div>
    );
}

export default EmployeeCount;
