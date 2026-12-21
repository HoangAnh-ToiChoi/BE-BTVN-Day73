"use client";

import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="flex p-3 gap-2">
            <button onClick={() => setCount(count + 1)}>tăng</button>
            <p>{count}</p>
            <button onClick={() => setCount(count - 1)}>giảm</button>
        </div>
    );
}
