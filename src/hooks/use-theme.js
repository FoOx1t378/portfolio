import { useLayoutEffect, useState } from "react"

export const useTheme = () => {
    const [theme, setTheme] = useState('light');
    useLayoutEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
    }, [theme])
    return { theme, setTheme}
}

// const items = [
//     {
//         id: 1,
//         title: "hello world",
//         price: 100,
//     },
//     {
//         id: 2,
//         title: "hello world",
//         price: 500,
//     },
//     {
//         id: 3,
//         title: "hello world",
//         price: 200,
//     },
//     {
//         id: 4,
//         title: "hello world",
//         price: 700,
//     },
// ]

// console.log(items.sort((a, b) => a.price - b.price));
