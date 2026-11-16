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

    const DonneeSalarie = createSlice({
    name: "DonneeEmployee",

    initialState: {
        Salarie: [] as Employee[],
    },

    reducers: {
        GestionSalarie(state, action: PayloadAction<Employee>) {
        state.Salarie.push(action.payload);
        },
    },
});

export const { GestionSalarie } = DonneeSalarie.actions;
export default DonneeSalarie.reducer;