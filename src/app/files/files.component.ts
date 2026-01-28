import { Component } from '@angular/core';
import { HeaderComponent } from "../shared/header/header.component";
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { CommonModule } from '@angular/common';
import { Evento } from '../models/evento';
import { SolicitudEvento } from '../models/solicitudEvento';
import {NgxPaginationModule} from 'ngx-pagination';
import { Router } from '@angular/router';
import { FilesServiceService } from '../services/files-service.service';


@Component({
  selector: 'app-files',
  standalone: true,
  imports: [
    HeaderComponent,
    MatTableModule,
    MatPaginatorModule,
    CommonModule,
    NgxPaginationModule
  ],
  templateUrl: './files.component.html',
  styleUrl: './files.component.css'
})

export class FilesComponent {

  constructor(
    private fileService: FilesServiceService,
    private router: Router,
  ){}

  p: number = 1;

  displayedColumns: string[] = ['name', 'categories', 'date', 'location','details'];
  
  solicitudes: SolicitudEvento[]= [
    
    
  ]

  ngOnInit(): void {
  this.solicitudes = this.fileService.getSolicitudes();
}

verDetalles(id: string) {
  this.router.navigate(['/details', id]);
}
}

