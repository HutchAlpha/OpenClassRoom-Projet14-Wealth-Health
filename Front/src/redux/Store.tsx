import { configureStore } from "@reduxjs/toolkit";
import DonneeSalarie from "./DonneeSalarie.tsx";

const store = configureStore({
  reducer: {
    DonneeEmployee: DonneeSalarie
  }
});

export default store;