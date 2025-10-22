import React, { Component } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import MenuDepartamentos from './components/MenuDepartamentos'
import HomeDepartamentos from './components/HomeDepartamentos'
import CreateDepartamentos from './components/CreateDepartamentos'
import UpdateDepartamentos from './components/UpdateDepartamentos'

export default class Router extends Component {
    render() {
        function UpdateElement() {
            var {id, nombre, localidad} = useParams();
            return<UpdateDepartamentos id={id} nombre={nombre} localidad={localidad}/>
        }
        return (
            <BrowserRouter>
                <MenuDepartamentos />
                <Routes>
                    <Route path="/" element={<HomeDepartamentos />} />
                    <Route path="/create" element={<CreateDepartamentos />} />
                    <Route path="/update/:id/:nombre/:localidad" element={<UpdateElement />} />
                </Routes>
            </BrowserRouter>
        )
    }
}
