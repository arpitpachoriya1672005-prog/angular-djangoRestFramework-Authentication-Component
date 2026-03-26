// Clean Architecture Refactor - Original Implementation
import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
	selector: 'app-home',
	templateUrl: './dashboard.view.html',
	styleUrls: ['./dashboard.view.scss']
})
export class DashboardView implements OnInit {

	username: any = "";

	constructor(private __api: ApiService) { }

	ngOnInit(): void {
		this.load()
	}

	load(){
		this.__api.getUser().subscribe((res: any) => {
			this.username = res.username
		}, (errors: any) => {
			console.log(errors);
		})
	}
}
