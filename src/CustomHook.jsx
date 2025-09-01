import React, { Fragment } from 'react'
import { useCounter } from './Hooks/useCounter';
import { useFetch } from './Hooks/useFetch';
import { Card } from './Components/Card';
import Loading from './Components/Loading';
import './App.css';

const CustomHook = () => {
    const {counter, increment, decrement, reset} = useCounter(1);
    const {data, loading, error} = useFetch(`https://rickandmortyapi.com/api/character/${counter}`);
    
    return (
        <Fragment>
            <h1>Informacion de Rick and Morty</h1>
            <hr />
            {loading ? <Loading />
            : (<Card id={data.id} name={data.name} status={data.status} species={data.species} image={data.image}/>)}
            <hr />
            <button className="btn btn-primary" onClick={() => decrement()}>Anterior</button>
            <button className="btn btn-primary" onClick={() => reset()}>Reset</button>
            <button className="btn btn-primary" onClick={() => increment()}>Siguiente</button>
        </Fragment>
    )
}

export default CustomHook
