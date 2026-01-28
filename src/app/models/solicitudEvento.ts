import { Evento } from "./evento";

export class SolicitudEvento{
    idSolicitud: string="";
    fechaEnvio: string="";
    estado:string="";
    evento!:Evento;
}