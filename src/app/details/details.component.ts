import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../shared/header/header.component';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FilesServiceService } from '../services/files-service.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Renderer2, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';


@Component({
  selector: 'app-details',
  standalone: true,
  imports: [
    HeaderComponent,
    CommonModule,
    FormsModule,
    MatIconModule
  ],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit{

  constructor(
    private fileService: FilesServiceService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) {};

  public solis: Array<any> =[];
  public solicitudActual: any;

  darktheme: boolean = false;
  modal: boolean = false;
  modal_1: boolean = false;
  modal_2: boolean = false;

  showModal = false;
  modalType: 'reject' | 'accept' | null = null;


  name: string='name event';
  description: string='description event';
  additional: string='add info event';
  duration: string='10/10/10';
  location: string='Exapme AV 1234';
  id: string='001';

  public linkimg1: string ="https://somosiberoamerica.org/wp-content/uploads/2022/09/Onda-Pais-Imagen-destacada.jpg"
  public linkimg2: string ="https://enciclopendia.com/wp-content/uploads/cultura-popular-en-accion-scaled.jpg"
  public linkimg3: string ="https://www.raah.org.in/wp-content/uploads/2019/10/celebration-crowd-event-2283996.jpg"

  ngOnInit(): void {
  const id = this.activatedRoute.snapshot.paramMap.get('id');

  if (id) {
    this.solicitudActual = this.fileService.getSolicitudById(id);
  }
}

  public socialNets : Array<string> = ['Facebook','Twitter','Instagram','Youtube']

  decline(){
    this.darktheme = true;
    this.modal = true;
    this.modal_1 = true;
    this.modal_2 = false;
  }
  accept(){
    this.darktheme = true;
    this.modal = true;
    this.modal_1 = false;
    this.modal_2 = true;
  }
  volver(){
    this.renderer.removeStyle(this.document.body, 'overflow');
    this.router.navigate(['/'])
  }

  openReject() {
  this.showModal = true;
  this.modalType = 'reject';  
  this.renderer.setStyle(this.document.body, 'overflow', 'hidden');
  }

  openAccept() {
  this.showModal = true;
  this.modalType = 'accept';
  this.renderer.setStyle(this.document.body, 'overflow', 'hidden');
  }

  closeModal() {
  this.showModal = false;
  this.modalType = null;
  this.renderer.removeStyle(this.document.body, 'overflow');
  }

}
