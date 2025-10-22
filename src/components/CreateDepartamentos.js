import React, { Component } from 'react'
import Global from '../Global';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

export default class CreateDepartamentos extends Component {
    cajaNumero = React.createRef();
    cajaNombre = React.createRef();
    cajaLocalidad = React.createRef();
    urlDepart = Global.apiDepartamento;

    state = {
        status: false
    }

    insertDepartamento = (event) => {
        event.preventDefault();
        var request = "api/Departamentos";
        var id = parseInt(this.cajaNumero.current.value);
        var nombre = this.cajaNombre.current.value;
        var localidad = this.cajaLocalidad.current.value;

        var depart = {
            numero: id,
            nombre: nombre,
            localidad: localidad
        }

        axios.post(this.urlDepart + request, depart).then(response => {
            this.setState({
                status: true
            })
        })
    }

  render() {
    return (
      <div>
        {
            this.state.status == true &&
            <Navigate to="/"/>
        }
        <h1>New Departamentos</h1>
        <form>
            <label>Numero: </label>
            <input type='text' ref={this.cajaNumero} className='form-control'/>
            <label>Nombre: </label>
            <input type='text' ref={this.cajaNombre} className='form-control'/>
            <label>Localidad: </label>
            <input type='text' ref={this.cajaLocalidad} className='form-control'/>
            <button className='btn btn-info' onClick={this.insertDepartamento}>Nuevo departamento</button>
        </form>
      </div>
    )
  }
}
