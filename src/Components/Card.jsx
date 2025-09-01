import React, { Fragment } from 'react'

export const Card = ({id, name, status, species, image}) => {
    return (
        <Fragment style = {{height:200}}>
            <h2 className="text-captialize">Numero: {id} - {name}</h2>
            <h5>Estado: {status}</h5>
            <h5>Especie: {species}</h5>
            <img src={image} alt={name} className="img-thumbnail"/>
        </Fragment>
    )
}