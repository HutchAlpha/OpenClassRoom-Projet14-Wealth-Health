import './scss/_View.scss';
import { useState } from 'react';
import { usStates } from "./Donnee/UsState.tsx";
import {GestionSalarie} from './redux/DonneeSalarie.tsx';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';


export default function View() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [erreur, setErreur] = useState('');

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState('');
    const [startDate, setStartDate] = useState('');
    const [street, setStreet] = useState('');
    const [city, setCity] = useState('');
    const [state, setState] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [department, setDepartment] = useState('');
    
        
    const handleSubmit = (event) => {
        event.preventDefault();

        async function EmployeeData() {
        const FormDonneeEmployee = {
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
            setErreur('Tous les champs sont requis !');
            return;
        }

        if(startDate <= dateOfBirth){
            setErreur("Veuillez inscrire réelement votre date de naissances !");
            return;
        }

        setErreur('');

        console.log('Donnée Salarié récoltées :', FormDonneeEmployee);

        try {
            dispatch(GestionSalarie(FormDonneeEmployee));
            navigate('/salarie');
        } catch (error) {
            console.log('Erreur lors de la transmission des données dans le store :', error);
            setErreur('Une erreur est survenue lors de l’enregistrement.');
        }
    }
    EmployeeData();
    };

    return (
        <>
            <div className="view">
                <div className="view__form-container">
                    <h1 className="view__title">Create Employee</h1>

                    <form onSubmit={handleSubmit} action="#" id="create-employee" className="view__form">
                        <label htmlFor="first-name" className="view__label">First Name</label>
                        <input type="text" id="first-name" name="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="view__input" />

                        <label htmlFor="last-name" className="view__label">Last Name</label>
                        <input type="text" id="last-name" name="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} className="view__input"/>

                        <label htmlFor="date-of-birth" className="view__label">Date of Birth</label>
                        <input type="date" id="date-of-birth" name="date-of-birth" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} className="view__input"/>

                        <label htmlFor="start-date" className="view__label">Start Date</label>
                        <input type="date" id="start-date" name="start-date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="view__input"/>

                        <fieldset className="view__address">
                            <legend className="view__address-title">Address</legend>

                            <label htmlFor="street" className="view__label">Street</label>
                            <input type="text" id="street" name="street" value={street} onChange={(e) => setStreet(e.target.value)} className="view__input"/>

                            <label htmlFor="city" className="view__label">City</label>
                            <input type="text" id="city" name="city" value={city} onChange={(e) => setCity(e.target.value)} className="view__input"/>

                            <label htmlFor="state" className="view__label">State</label>
                            <select name="state" id="state" value={state} onChange={(e) => setState(e.target.value)} className="view__select">
                                <option value="">Select a state</option>

                                {usStates.map((state) => (
                                    <option key={state.abbreviation} value={state.abbreviation}>
                                        {state.name}
                                    </option>
                                ))}
                            </select>

                            <label htmlFor="zip-code" className="view__label">Zip Code</label>
                            <input type="number" id="zip-code" name="zip-code" value={zipCode} onChange={(e) => setZipCode(e.target.value)} className="view__input"/>
                        </fieldset>

                        <label htmlFor="department" className="view__label">Department</label>
                        <select name="department" id="department" value={department} onChange={(e) => setDepartment(e.target.value)} className="view__select">
                            <option value="">Select a department</option>
                            <option value="sales">Sales</option>
                            <option value="marketing">Marketing</option>
                            <option value="engineering">Engineering</option>
                            <option value="human-resources">Human Resources</option>
                            <option value="legal">Legal</option>
                        </select>

                        {erreur && (
                            <p className="view__erreur" role="alert">
                                {erreur}
                            </p>
                        )}

                        <button type="submit" id="SaveForm" className="view__save-button">Save</button>
                    </form>
                </div>

                <div id="confirmation" className="view__modal"></div>
            </div>
        </>
    );
}