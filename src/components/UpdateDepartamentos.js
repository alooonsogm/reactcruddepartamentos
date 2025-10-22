import React, { Component } from 'react'
import Global from '../Global';
import { Navigate } from 'react-router-dom';
import axios from 'axios';

export default class UpdateDepartamentos extends Component {
    cajaNumero = React.createRef();
    cajaNombre = React.createRef();
    cajaLocalidad = React.createRef();
    urlDepart = Global.apiDepartamento;

    state = {
        status: false
    }

    updateDepartamento = (event) => {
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

        axios.put(this.urlDepart + request, depart).then(response => {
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
        <h1>Update Departamento</h1>
        <form>
            <label>Numero: </label>
            {/*Ponemos el input del numero hidden ya que no tenemos que dejar que le cliente modifique el numero porque sino dara error el PUT*/}
            {/*En React en vez de value habra que poner defaultValue en los input porque sino no dejara escribir en los input */}
            <input type='hidden' ref={this.cajaNumero} className='form-control' defaultValue={this.props.id}/>
            <label>Nombre: </label>
            <input type='text' ref={this.cajaNombre} className='form-control' defaultValue={this.props.nombre}/>
            <label>Localidad: </label>
            <input type='text' ref={this.cajaLocalidad} className='form-control' defaultValue={this.props.localidad}/>
            <button className='btn btn-info' onClick={this.updateDepartamento}>Update</button>
        </form>
      </div>
    )
  }
}
