import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LibrosComponent } from './components/libros/libros.component';
import { AutoresComponent } from './components/autores/autores.component';
import { ExtraComponent } from './components/extra/extra.component';
import { LibroDetalleComponent } from './components/libro-detalle/libro-detalle.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'libros/:id', component: LibroDetalleComponent },
  { path: 'libros', component: LibrosComponent },
  { path: 'autores', component: AutoresComponent },
  { path: 'extra', component: ExtraComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
