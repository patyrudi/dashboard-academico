import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { PasantiaService } from '../../../services/pasantia.service';
import { SolicitudTutor, FormularioTutor } from '../../../models/pasantia.model';

@Component({
  selector: 'app-tutor-pasantia',
  standalone: false,
  templateUrl: './tutor-pasantia.component.html',
  styleUrls: ['./tutor-pasantia.component.scss']
})
export class TutorPasantiaComponent implements OnInit {
  solicitudes$!: Observable<SolicitudTutor[]>;
  formularios$!: Observable<FormularioTutor[]>;

  constructor(private pasantiaService: PasantiaService) {}

  ngOnInit(): void {
    this.solicitudes$ = this.pasantiaService.getSolicitudesTutor();
    this.formularios$ = this.pasantiaService.getFormulariosTutor();
  }

  toggleDetalle(solicitud: SolicitudTutor): void {
    solicitud.showDetalle = !solicitud.showDetalle;
  }
}
