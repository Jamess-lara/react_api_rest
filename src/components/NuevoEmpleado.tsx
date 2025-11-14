import { type ChangeEvent, useState } from "react"
import { appsettings } from "../settings/appsettings"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"
import type { IEmpleado } from "./Interfaces/IEmpleado"
import {Container,Row,Col,Form,FormGroup,Label,Input,Button}from "reactstrap"


const initialEmpleado = {
    nombre: '',
    correo: '',
    telefono: '',
    sueldo:0
}
export function NuevoEmpleado(){

    const [empleado, setEmpleado] = useState<IEmpleado>(initialEmpleado);
    const navigate = useNavigate();

    const inputChangeValue = (event: ChangeEvent<HTMLInputElement>)=>{
        const inputName = event.target.name;
        const inputValue= event.target.value;

        setEmpleado({...empleado,[inputName]: inputValue});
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
                            <Input type="text" name="nombre" onChange={inputChangeValue} value={empleado.nombre}>
                            </Input>
                    </FormGroup> 
                </Form>
                </Col>
            </Row>
        </Container>
    )
}