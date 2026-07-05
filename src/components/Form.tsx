import type {SubmitEvent} from "react";
import {useAppDispatch} from "../app/hooks.ts";
import {putCity} from "../features/city/citySlice.ts";


const Form = () => {
    const dispatch = useAppDispatch()

    const handleClickSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim()
        dispatch(putCity(city))

    }

    return (
        <form onSubmit={handleClickSubmit}>
            <input type={"text"} name={"city"}/>
            <button type={"submit"}>Get weather</button>
        </form>
    );
};

export default Form;