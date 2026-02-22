import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoadingComponent } from './components/loading/loading.component';
import { RegisterComponent } from './components/register/register.component';
import { HomeComponent } from './components/home/home.component';
import { JuegosComponent } from './components/juegos/juegos.component';
import { TestsTriviasComponent } from './components/tests-trivias/tests-trivias.component';
import { DemoniosComponent } from './components/demonios/demonios.component';
import { CazadoresComponent } from './components/cazadores/cazadores.component';
import { PerfilComponent } from './components/perfil/perfil.component';

const routes: Routes = [
  { path: '', component: LoadingComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'juegos', component: JuegosComponent },
  { path: 'tests-trivias', component: TestsTriviasComponent },
  { path: 'demonios', component: DemoniosComponent },
  { path: 'cazadores', component: CazadoresComponent },
  { path: 'perfil', component: PerfilComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
