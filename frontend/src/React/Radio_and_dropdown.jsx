import { useState } from "react"

export default function Radio_and_dropdown() {
    const [gender, setGender] = useState()
    const [city, setCity] = useState('delhi');
    return (
        <>
            <h1>Handle Radio and Dropdown</h1>
            <h4>Select Gender</h4>
            <input type="radio" id="male" value={"male"} name="gender"
                onChange={(event) => setGender(event.target.value)} />
            <label htmlFor="male"> Male</label>


            <input type="radio" id="female" value={"female"} name="gender"
                onChange={(event) => setGender(event.target.value)} />
            <label htmlFor="female"> Female</label>


            <br />
            <h2>Selected Gender :{gender}</h2>
            <br /><br />


            <h4>Select City</h4>
            <select onChange={(event)=>setCity(event.target.value)}>
                <option value="select">select</option>
                <option value="noida">noida</option>
                <option value="delhi">delhi</option>
                <option value="Gurugram">Gurugram</option>
            </select>
              <h2>Selected City : {city}</h2>
        </>
    )
}