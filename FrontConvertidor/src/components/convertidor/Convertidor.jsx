import { useState } from "react";
import axios from "axios"
import './convertidor.css'


export const convertidor = () => ({
    from: '',
    to: '',
    amount: '',
    
});

const [result, setResult] = useState(null);
const [error, setEror] = useState('');

const currencyCode = ['GTQ', 'EUR', 'USD', 'MXN', 'CAD', 'HNL'];

const handleChange = (evento) => {
    console.log(evento)
    const { name, value } = evento.target;
    console/log(name, value)
    setFormData((prevData) => ({
        ...prevData,
        [name]: value
    }))

}

const handleSubmit = async () => {
    evento.preventoDefault();
    try {
        const response = await axios.post(
            'http>//localhost:3000/api/v1/convert',
            formData
        )
        console.log(response)

        setResult(response?.data)
        setError('');




    } catch (error) {
        setError
        'Error',
        error?.response ? error?.response.data : error?.message
    }
}

return (
    <div>
    <section className="converter">
        <form OnSubmit={handleSubmit}>
            <select
            name="from"
            value={FormData.from}
            onChange={handleChange}
            className="input"
            >
                <option value="">Moneda de origen</option>
                {currencyCode.map((code) => (
                    <option key={code} value={code}>
                        {code}
                    </option>
                ))}
            </select>

                        <select
            name="to"
            value={FormData.to}
            onChange={handleChange}
            className="input"
            >
                <option value="">Moneda de origen</option>
                {currencyCode.map((code) => (
                    <option key={code} value={code}>
                        {code}
                    </option>
                ))}
            </select>
            <input 
                name="amount"
                value={FormData.amount}
                onChange={handleChange}
                placeholder="Escribe el monto a convertir"
                type="number"
                className="input"
                />
                <button type="submit" className="submit-btn">
                    Convertir
                </button>
        </form>
        {result && (
            <div className="result">
                <p>
                    Total de la conversion: {result.conversionAmount} { result.target }
                    <p>
                        Tipo de cambio;{ result.conversionRate}
                    </p>
                </p>
            </div>
        )}
        {error && <p className="error">Error: {error}</p>}
    </section>
    </div>
)
