import { useEffect, useState } from 'react';
import './scss/_DetailSalaries.scss';
import { useSelector } from 'react-redux';

import DataTable, { Column } from 'datatables.net-react';
import DtCore from 'datatables.net-dt';
import 'datatables.net-dt/css';

//! Association du cœur DataTables au composant React
DataTable.use(DtCore);

interface Employees {
    firstName: string;
    lastName: string;
    startDate: string;
    department: string;
    dateOfBirth: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
}

export default function DetailSalaries() {
    const [Salaries, setSalaries] = useState<Employees[]>([]);

    //! Récupération des donnée du Store en tableau
    const SalarieFromStore = useSelector(
    (state: any) => state.DonneeEmployee.Salaries
    );

    console.log('Données salarié récupérées :', Salaries);

    useEffect(() => {
        setSalaries(SalarieFromStore);
    }, [SalarieFromStore]);

    return (
        <div className="detail-salaries">
            <h1 className="detail-salaries__title">Current Employee</h1>
            {Salaries.length === 0 ? (
                <p className="detail-salaries__empty">No Employee found</p>
            ) : (
                <div className="detail-salaries__table-container" role="region" aria-label="Liste des salariés, défilement horizontal possible" tabIndex={0}>
                    <DataTable data={Salaries} className="detail-salaries__table display ">
                        <Column title="First Name" data="firstName" />
                        <Column title="Last Name" data="lastName" />
                        <Column title="Start Date" data="startDate" />
                        <Column title="Department" data="department" />
                        <Column title="Date of Birth" data="dateOfBirth" />
                        <Column title="Street" data="street" />
                        <Column title="City" data="city" />
                        <Column title="State" data="state" />
                        <Column title="Zip Code" data="zipCode" />
                    </DataTable>
                </div>
            )}
        </div>
    );
}

