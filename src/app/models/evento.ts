import { Categoria } from "./categoria";
import { RedSocial } from "./redSocial";
import { Imagen } from "./imagen";

export class Evento{
    nombreEvento: string = "";
    descripcion: string = "";
    informacionAdd: string = "";
    redesSociales!: RedSocial[];
    duracion: string="";
    categorias!: Categoria[];
    ubicacion: string="";
    imagenes!: Imagen[]; 
}

/*
export class Evento{
    nombre: string = "";
    ubicacion: string="";
    categorias!: Categoria[];
}
*/