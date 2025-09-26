import { Injectable } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';


declare var $: any;


@Injectable({
  providedIn: 'root'
})
export class AdminLteService {

constructor(private router: Router) {}

  initialize() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        // Reinitialize AdminLTE components after route change
        setTimeout(() => {
          this.initAdminLTE();
        }, 100);
      });
  }

  private initAdminLTE() {
    // Initialize AdminLTE components
    if (typeof $ !== 'undefined') {
      // Initialize sidebar treeview
      $('[data-widget="treeview"]').Treeview('init');

      // Initialize other AdminLTE components as needed
      // $('[data-toggle="push-menu"]').PushMenu('init');
      // $('[data-widget="control-sidebar"]').ControlSidebar('init');
    }
  }


}
