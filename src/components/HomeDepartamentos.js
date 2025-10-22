import React, { Component } from 'react'
import loadImage from "../assets/images/loading.jpg"
import Global from "../Global"
import axios from 'axios'
import { Navigate, NavLink } from 'react-router-dom';

export default class HomeDepartamentos extends Component {
    urlDepart = Global.apiDepartamento;
    state = {
        departamento: [],
        status: false
    }

    loadDepartamentos = () => {
        var request = "api/Departamentos";
        axios.get(this.urlDepart + request).then(response => {
            this.setState({
                departamento: response.data,
                status: true
            })
        })
    }

    deleteDepartamento = (idDepart) => {
        var request = "api/Departamentos/" + idDepart;
        axios.delete(this.urlDepart + request).then(response => {
            console.log("Departamento eliminado");
            this.loadDepartamentos();
        })
    }

    componentDidMount = () => {
        this.loadDepartamentos();
    }

    render() {
        if (this.state.status == false) {
            return (<img src={loadImage} alt='imagen' />);
        } else {
            return (
                <div>
                    <h1>Home Departamentos</h1>
                    <table className='table table-success'>
                        <thead>
                            <tr>
                                <th>Numero</th>
                                <th>Nombre</th>
                                <th>Localidad</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                this.state.departamento.map((depart, index) => {
                                    return (<tr key={index}>
                                        <td>{depart.numero}</td>
                                        <td>{depart.nombre}</td>
                                        <td>{depart.localidad}</td>
                                        <td>
                                            <NavLink className="btn btn-info" to={"/update/" + depart.numero + "/" + depart.nombre + "/" + depart.localidad}>Update</NavLink>
                                            <button className='btn btn-danger' onClick={() => { this.deleteDepartamento(depart.numero) }}>Delete</button>
                                        </td>
                                    </tr>)
                                })
                            }
                        </tbody>
                    </table>
                </div>
            )
        }
    }
}
