import { EventEmitter, Injectable, Output } from '@angular/core';
import { SolicitudEvento } from '../models/solicitudEvento';

@Injectable({
  providedIn: 'root'
})
export class FilesServiceService {

  private solicitudes: SolicitudEvento[] = [
    {
      idSolicitud:'001',
      fechaEnvio: '20/11/2024',
      estado: 'A',
      evento:{
        nombreEvento: 'Maratón de Huanchaco 2024',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec, gravida porttitor ad ligula praesent sem taciti aliquet.',
        informacionAdd: 'orem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec, gravida porttitor ad ligula praesent sem taciti aliquet.',
        redesSociales:[
          {nombreRedSocial:'Facebook', url:'https://www.facebook.com/'},
          {nombreRedSocial:'Youtube',url:'https://www.youtube.com/'},
          {nombreRedSocial:'Instagram',url:'https://www.instagram.com/accounts/login/'},
          {nombreRedSocial:'Twitter',url:'https://x.com/?lang=es'}
        ],
        duracion: '12/12/2024 3:00pm - 15/12/2024 3:00pm',
        categorias: [
          {idCagtegoria:'002',nombreCategoria:'Caridad'},
          {idCagtegoria:'004',nombreCategoria:'Deportes'},
          {idCagtegoria:'005',nombreCategoria:'Educativo'},
        ],
        ubicacion: 'Huanchaco',
        imagenes: [
          {url:'https://somosiberoamerica.org/wp-content/uploads/2022/09/Onda-Pais-Imagen-destacada.jpg'},
          {url:'https://enciclopendia.com/wp-content/uploads/cultura-popular-en-accion-scaled.jpg'},
          {url:'https://concepto.de/wp-content/uploads/2014/08/cultura-japonesa-e1551312944406.jpg'},
        ]
      }
    },
    {
      idSolicitud:'002',
      fechaEnvio: '20/11/2024',
      estado: 'B',
      evento:{
        nombreEvento: 'XC 90 2025',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec, gravida porttitor ad ligula praesent sem taciti aliquet.',
        informacionAdd: '',
        redesSociales:[
          {nombreRedSocial:'Facebook', url:'https://www.facebook.com/'},
          {nombreRedSocial:'Instagram',url:'https://www.instagram.com/accounts/login/'},
        ],
        duracion: '14/12/2024 3:00pm - 14/12/2024 5:00pm',
        categorias: [
          {idCagtegoria:'004',nombreCategoria:'Deportes'},
          {idCagtegoria:'006',nombreCategoria:'Entretenimiento'},
        ],
        ubicacion: 'Moche',
        imagenes: [
          {url:'https://somosiberoamerica.org/wp-content/uploads/2022/09/Onda-Pais-Imagen-destacada.jpg'},
          {url:'https://enciclopendia.com/wp-content/uploads/cultura-popular-en-accion-scaled.jpg'},
          {url:'https://www.raah.org.in/wp-content/uploads/2019/10/celebration-crowd-event-2283996.jpg'},
        ]
      }
    },
    
    {
      idSolicitud:'003',
      fechaEnvio: '22/11/2024',
      estado: 'B',
      evento:{
        nombreEvento: 'El Festival de Música Latinoamericana',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec, gravida porttitor ad ligula praesent sem taciti aliquet.',
        informacionAdd: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec, gravida porttitor ad ligula praesent sem taciti aliquet.',
        redesSociales:[
          {nombreRedSocial:'Facebook', url:'https://www.facebook.com/'},
          {nombreRedSocial:'Youtube',url:'https://www.youtube.com/'},
        ],
        duracion: '19/11/2024 1:00pm - 20/12/2024 1:00pm',
        categorias: [
          {idCagtegoria:'001',nombreCategoria:'Arte y Cultura'},
          {idCagtegoria:'009',nombreCategoria:'Música'},
        ],
        ubicacion: 'Moche',
        imagenes: [
          {url:'https://greenglobaltravel.com/wp-content/uploads/2021/03/Cultural-Festivals-Around-the-World.jpg'},
          {url:'https://enciclopendia.com/wp-content/uploads/cultura-popular-en-accion-scaled.jpg'},
          {url:'https://www.raah.org.in/wp-content/uploads/2019/10/celebration-crowd-event-2283996.jpg'},
          {url:'https://ssracs.edu.in/wp-content/uploads/2017/11/DSC_0096-1210x642.jpg'},
          {url:'https://somosiberoamerica.org/wp-content/uploads/2022/09/Onda-Pais-Imagen-destacada.jpg'},
        ]
      }
    },
    {
      idSolicitud:'004',
      fechaEnvio: '23/11/2024',
      estado: 'C',
      evento:{
        nombreEvento: 'UPAO activa campaña Cao Ancestral',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec',
        informacionAdd: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec',
        redesSociales:[
          {nombreRedSocial:'Facebook', url:'https://www.facebook.com/'},
          {nombreRedSocial:'Youtube',url:'https://www.youtube.com/'},
          {nombreRedSocial:'Instagram',url:'https://www.instagram.com/accounts/login/'},
        ],
        duracion: '21/11/2024 1:00pm - 21/11/2024 1:00pm',
        categorias: [
          {idCagtegoria:'001',nombreCategoria:'Arte y Cultura'},
          {idCagtegoria:'005',nombreCategoria:'Educativo'},
        ],
        ubicacion: 'Trujillo',
        imagenes: [
          {url:'https://greenglobaltravel.com/wp-content/uploads/2021/03/Cultural-Festivals-Around-the-World.jpg'},
          {url:'https://ssracs.edu.in/wp-content/uploads/2017/11/DSC_0096-1210x642.jpg'},
          {url:'https://www.raah.org.in/wp-content/uploads/2019/10/celebration-crowd-event-2283996.jpg'},
        ]
      }
    },
    {
      idSolicitud:'005',
      fechaEnvio: '26/11/2024',
      estado: 'C',
      evento:{
        nombreEvento: 'Se estrena muestra colectiva Nuevas Miradas 2023/2024',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec',
        informacionAdd: '',
        redesSociales:[
          {nombreRedSocial:'Instagram',url:'https://www.instagram.com/accounts/login/'},
          {nombreRedSocial:'Twitter',url:'https://x.com/?lang=es'}
        ],
        duracion: '15/12/2024 1:00pm - 20/12/2024 1:00pm',
        categorias: [
          {idCagtegoria:'003',nombreCategoria:'Cine'},
          {idCagtegoria:'007',nombreCategoria:'Fiestas'},
        ],
        ubicacion: 'Laredo',
        imagenes: [
          {url:'https://greenglobaltravel.com/wp-content/uploads/2021/03/Cultural-Festivals-Around-the-World.jpg'},
          {url:'https://ssracs.edu.in/wp-content/uploads/2017/11/DSC_0096-1210x642.jpg'},
          {url:'https://www.raah.org.in/wp-content/uploads/2019/10/celebration-crowd-event-2283996.jpg'},
        ]
      }
    },
    {
      idSolicitud:'006',
      fechaEnvio: '27/11/2024',
      estado: 'A',
      evento:{
        nombreEvento: 'Feria Expo Mall',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec',
        informacionAdd: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec',
        redesSociales:[
          {nombreRedSocial:'Youtube',url:'https://www.youtube.com/'},
          {nombreRedSocial:'Instagram',url:'https://www.instagram.com/accounts/login/'},
          {nombreRedSocial:'Twitter',url:'https://x.com/?lang=es'}
        ],
        duracion: '18/12/2024 5:00pm - 20/12/2024 5:00pm',
        categorias: [
          {idCagtegoria:'002',nombreCategoria:'Caridad'},
          {idCagtegoria:'006',nombreCategoria:'Entretenimiento'},
        ],
        ubicacion: 'Trujillo',
        imagenes: [
          {url:'https://greenglobaltravel.com/wp-content/uploads/2021/03/Cultural-Festivals-Around-the-World.jpg'},
          {url:'https://ssracs.edu.in/wp-content/uploads/2017/11/DSC_0096-1210x642.jpg'},
          {url:'https://tripjive.com/wp-content/uploads/2023/12/Tokyo-unique-festivals-and-cultural-events-throughout-the-year-768x439.jpg'},
        ]
      }
    },
    {
      idSolicitud:'007',
      fechaEnvio: '28/11/2024',
      estado: 'B',
      evento:{
        nombreEvento: 'Gran Feria Gastronomica 2024',
        descripcion: 'Lorem ipsum dolor sit amet consectetur adipiscing elit eu inceptos, magnis rhoncus in consequat venenatis suscipit non tortor vehicula donec',
        informacionAdd: '',
        redesSociales:[
        ],
        duracion: '20/12/2024 5:00pm - 20/12/2024 9:00pm',
        categorias: [
          {idCagtegoria:'001',nombreCategoria:'Arte y Cultura'},
          {idCagtegoria:'005',nombreCategoria:'Educativo'},
          {idCagtegoria:'008',nombreCategoria:'Gastronomía'},
        ],
        ubicacion: 'Moche',
        imagenes: [
          {url:'https://greenglobaltravel.com/wp-content/uploads/2021/03/Cultural-Festivals-Around-the-World.jpg'},
          {url:'https://ssracs.edu.in/wp-content/uploads/2017/11/DSC_0096-1210x642.jpg'},
          {url:'https://tripjive.com/wp-content/uploads/2023/12/Tokyo-unique-festivals-and-cultural-events-throughout-the-year-768x439.jpg'},
        ]
      }
      
    },
  ];

  getSolicitudes(): SolicitudEvento[] {
    return this.solicitudes;
  }

  getSolicitudById(id: string): SolicitudEvento | undefined {
    return this.solicitudes.find(s => s.idSolicitud === id);
  }
  
  constructor() { }
}
