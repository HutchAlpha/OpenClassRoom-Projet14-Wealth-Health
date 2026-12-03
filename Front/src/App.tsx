import { Routes, Route } from "react-router";

import Header from "./Header.tsx";
import Formulaire from "./Formulaire.tsx";
import DetailSalaries from "./DetailSalaries.tsx";

import "./scss/App.scss";

export default function App() {
    return (
        <>
        <Header />

        <Routes>
            <Route path="/" element={<Formulaire/>} />
            <Route path="/salaries" element={<DetailSalaries />} />
        </Routes>
        </>
    );
}