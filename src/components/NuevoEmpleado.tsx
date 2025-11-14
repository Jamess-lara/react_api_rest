import { type ChangeEvent, useState } from "react"
import { appsettings } from "../settings/appsettings"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import type { IEmpleado } from "./Interfaces/IEmpleado"
import {Container,Row,Col,Form,FormGroup,Label,Input,Button}from "reactstrap"



const initialEmpleado = {
    name: '',
    email: '',
    phone: '',
    salary:0
}
export function NuevoEmpleado(){

    const [empleado, setEmpleado] = useState<IEmpleado>(initialEmpleado);
    const navigate = useNavigate();

    const inputChangeValue = (event: ChangeEvent<HTMLInputElement>)=>{
        const inputName = event.target.name;
        const inputValue= event.target.value;
        console.log(inputName,":", inputValue)

        setEmpleado({...empleado,[inputName]: inputValue});
    }

    const guardar = async ()=>{
        const response = await fetch(`${appsettings.apiURL}Create`,{
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(empleado)
        })
        if(response.ok){
            navigate("/")
        }else{
            Swal.fire({
                title:"Error!",
                text:"No se pudo guardar el empleado",
                icon: "warning"
            });
        }
    }

    const volver = ()=>{
        navigate('/');
    }


    return(
        <Container className="mt-5">
            <Row>
                <Col sm={{size:8, offset:2}}>
                <h4>Nuevo Empleado</h4>
                <hr/>
                <Form>
                    <FormGroup>
                        <Label>Nombre</Label>
                            <Input type="text" name="name" onChange={inputChangeValue} value={empleado.name}>
                            </Input>
                    </FormGroup>
                    <FormGroup>
                        <Label>Correo</Label>
                            <Input type="text" name="email" onChange={inputChangeValue} value={empleado.email}>
                            </Input>
                    </FormGroup>
                    <FormGroup>
                        <Label>Telefono</Label>
                            <Input type="text" name="phone" onChange={inputChangeValue} value={empleado.phone}>
                            </Input>
                    </FormGroup>
                    <FormGroup>
                        <Label>Sueldo</Label>
                            <Input type="number" name="salary" onChange={inputChangeValue} value={empleado.salary}>
                            </Input>
                    </FormGroup> 
                </Form>
                <Button color="primary"className="me-4"onClick={guardar}>Guardar</Button>
                <Button color="secondary"onClick={volver}>Volver</Button>
                </Col>
            </Row>
        </Container>
    )
}