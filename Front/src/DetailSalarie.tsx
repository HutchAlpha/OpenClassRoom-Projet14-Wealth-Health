import { useEffect, useState } from 'react';
import './scss/_DetailSalarie.scss';
import { useSelector } from 'react-redux';

import DataTable, { Column } from 'datatables.net-react';
import DtCore from 'datatables.net-dt';
import 'datatables.net-dt/css';

//! Association du cœur DataTables au composant React
DataTable.use(DtCore);

interface Employee {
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

export default function DetailSalarie() {
    const [Salarie, setSalarie] = useState<Employee[]>([]);

    //! Récupération des donnée du Store en tableau
    const SalarieFromStore = useSelector(
    (state: any) => state.DonneeEmployee.Salarie
    );

    console.log('Données salarié récupérées :', Salarie);

    useEffect(() => {
        setSalarie(SalarieFromStore);
    }, [SalarieFromStore]);

    return (
        <div className="detail-salarie">
            <h1 className="detail-salarie__title">Current Employee</h1>
            {Salarie.length === 0 ? (
                <p className="detail-salarie__empty">No Employee found</p>
            ) : (
                <div className="detail-salarie__table-container" role="region" aria-label="Liste des salariés, défilement horizontal possible" tabIndex={0}>
                    <DataTable data={Salarie} className="detail-salarie__table display ">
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

