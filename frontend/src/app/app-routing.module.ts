// Clean Architecture Refactor - Original Implementation
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Added Components
import { AuthenticationComponent } from './components/authentication/authentication.component';
import { DashboardView } from './components/home/dashboard.view';
import { UserSettingsView } from './components/profile/user-settings.view';
import { NotfoundComponent } from './components/notfound/notfound.component';

import { PasswordResetComponent } from './components/password/password-reset/password-reset.component';
import { PasswordConfirmComponent } from './components/password/password-confirm/password-confirm.component';

// Guards
import { RoutesGuard } from './guards/routes.guard';
import { AuthenticationGuard } from './guards/authentication.guard';

const routes: Routes = [
	{ path: 'confirm-password', component: PasswordConfirmComponent, canActivate: [AuthenticationGuard]  },
	{ path: 'reset-password', component: PasswordResetComponent, canActivate: [AuthenticationGuard]  },
	{ path: 'authentication', component: AuthenticationComponent, canActivate: [AuthenticationGuard] },
	{ path: 'profile', component: UserSettingsView, canActivate: [RoutesGuard] },
	{ path: 'home', component: DashboardView, canActivate: [RoutesGuard] },
	{ path: '', pathMatch: 'full', redirectTo: 'home' },
	
	// Error page
	{ path: '404', component: NotfoundComponent },
	{ path: '**', redirectTo: '/404' }
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule]
})

export class AppRoutingModule { }
