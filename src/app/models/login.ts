export class Login {
    nombreUsuario: string = "";
    contrasenia: string = "";

    constructor(nombreUsuario: string, contrasenia: string) {
        this.nombreUsuario = nombreUsuario;
        this.contrasenia = contrasenia;
    }
}