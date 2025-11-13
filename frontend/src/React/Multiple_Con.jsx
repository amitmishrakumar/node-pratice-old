import { useState } from "react"

export default function Multiple_Con() {
    const [count, setCount] = useState(0);
    return (
        <>
            <h1>multiple conditions </h1>
            <button onClick={() => setCount(count + 1)}>click me </button>

            {
                count == 0 ? <h1>condition 0</h1>
                    : count == 1 ? <h1>condition 1</h1> :
                        count == 2 ? <h1>condition 2</h1>
                            : count == 3 ? <h1>condition 3</h1> :
                                count == 4 ? <h1>condition 4</h1>
                                    : count == 5 ? <h1>condition 5</h1>

                                        : "null data "
            }

        </>
    )
}