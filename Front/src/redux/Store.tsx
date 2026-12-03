import { configureStore } from "@reduxjs/toolkit";
import DonneeSalaries from "./DonneeSalaries.tsx";

const store = configureStore({
  reducer: {
    DonneeEmployee: DonneeSalaries
  }
});

export default store;