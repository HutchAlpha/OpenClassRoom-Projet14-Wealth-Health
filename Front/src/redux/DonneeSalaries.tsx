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

    const DonneeSalaries = createSlice({
        name: "DonneeEmployee",

        initialState: {
            Salaries: [] as Employee[],
        },

        reducers: {
            AjoutDesSalarie(state, action: PayloadAction<Employee>) {
                state.Salaries.push(action.payload);
            },
        },
    });

export const { AjoutDesSalarie } = DonneeSalaries.actions;
export default DonneeSalaries.reducer;