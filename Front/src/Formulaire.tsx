import './scss/_Formulaire.scss';
import { useState } from 'react';
import { usStates } from "./Donnee/UsState.tsx";
import {AjoutDesSalarie} from './redux/DonneeSalaries.tsx';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';

import { SelectMenuPlugins } from 'select-menu-plugin-par-hutch';

export default function Formulaire() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [erreur, setErreur] = useState('');
    const [modalOuverte, setModalOuverte] = useState(false);

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [startDate, setStartDate] = useState('');
    const [street, setStreet] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [department, setDepartment] = useState('');
    
    const donneeSelecteurState = usStates.map((item) => item.name);
    const donneeSelecteurDepartment = ['Sales', 'Marketing', 'Engineering', 'Human Resources', 'Legal'];

    const handleSelectState = (valeurChoisie: string) => {
        setState(valeurChoisie);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        function EmployeeData() {
        const FormDonneeSalaries = {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            dateOfBirth,
            startDate,
            department,
            street: street.trim(),
            city: city.trim(),
            state,
            zipCode: zipCode.trim()
        };

        if (firstName === '' || lastName === '' || dateOfBirth === '' || startDate === '' || street === '' || city === '' || state === '' || zipCode === '' || department === '') {
            setErreur('All fields are required !');
            return;
        }

        if(startDate <= dateOfBirth){
            setErreur("Please enter your actual date of birth !");
            return;
        }

        setErreur('');


        try {
            dispatch(AjoutDesSalarie(FormDonneeSalaries));
            setModalOuverte(true);
        } catch (error) {
            setErreur('An error occurred during saving, retry later !');
        }
    }

    EmployeeData();
};

    return (
        <>
            <div className="formulaire">
                <div className="formulaire__form-container">
                    <h1 className="formulaire__title">Create Employee</h1>

                    <form onSubmit={handleSubmit} action="#" id="create-employee" className="formulaire__form">
                        <label htmlFor="first-name" className="formulaire__label">First Name</label>
                        <input type="text" id="first-name" name="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="formulaire__input" />

                        <label htmlFor="last-name" className="formulaire__label">Last Name</label>
                        <input type="text" id="last-name" name="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="formulaire__input"/>

                        <label htmlFor="date-of-birth" className="formulaire__label">Date of Birth</label>
                        <input type="date" id="date-of-birth" name="date-of-birth" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} className="formulaire__input"/>

                        <label htmlFor="start-date" className="formulaire__label">Start Date</label>
                        <input type="date" id="start-date" name="start-date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="formulaire__input"/>

                        <fieldset className="formulaire__address">
                            <legend className="formulaire__address-title">Address</legend>

                            <label htmlFor="street" className="formulaire__label">Street</label>
                            <input type="text" id="street" name="street" value={street} onChange={(e) => setStreet(e.target.value)} className="formulaire__input"/>

                            <label htmlFor="city" className="formulaire__label">City</label>
                            <input type="text" id="city" name="city" value={city} onChange={(e) => setCity(e.target.value)} className="formulaire__input"/>

                            <label htmlFor="state" className="formulaire__label">State</label>

                            <SelectMenuPlugins
                                options={donneeSelecteurState}
                                placeholder="Select a State"
                                onChange={handleSelectState}
                            />

                            <label htmlFor="zip-code" className="formulaire__label">Zip Code</label>
                            <input type="number" id="zip-code" name="zip-code" value={zipCode} onChange={(e) => setZipCode(e.target.value)} className="formulaire__input"/>
                        </fieldset>

                        <label htmlFor="department" className="formulaire__label">Department</label>
                        
                        <SelectMenuPlugins
                            options={donneeSelecteurDepartment}
                            placeholder="Select a department"
                            onChange={(valeur) => setDepartment(valeur)}
                        />

                        {erreur && (
                            <p className="formulaire__erreur" role="alert">
                                {erreur}
                            </p>
                        )}

                        <button type="submit" id="SaveForm" className="formulaire__save-button">Save</button>
                    </form>
                </div>

                {modalOuverte && (
                    <div className="formulaire__modal-overlay">
                        <div className="formulaire__modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                            
                            <h2 id="modal-title">Employee Created!</h2>

                            <p>The employee has been successfully created.</p>

                            <button type="button" onClick={() => navigate('/salaries')} className="formulaire__modal-button">Close</button>
                        </div>
                    </div>
                )}
                
            </div>
        </>
    );
}