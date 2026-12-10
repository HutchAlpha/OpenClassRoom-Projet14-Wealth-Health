import { createSlice, PayloadAction } from "@reduxjs/toolkit";

    interface Employee {
        firstName: string;
        lastName: string;
        dateOfBirth: string;
        startDate: string;
        street: string;
        city: string;
        state: string;
        zipCode: string;
        department: string;
    }

    const SalariesStockes: Employee[] = JSON.parse(
        localStorage.getItem("Salaries") || "[]"
    );

    const DonneeSalaries = createSlice({
        name: "DonneeEmployee",

        initialState: {
            Salaries: SalariesStockes,
        },

        reducers: {
            AjoutDesSalarie(state, action: PayloadAction<Employee>) {
                state.Salaries.push(action.payload);

                localStorage.setItem(
                    "Salaries",
                    JSON.stringify(state.Salaries)
                );
            },
        },
    });

export const { AjoutDesSalarie } = DonneeSalaries.actions;
export default DonneeSalaries.reducer;