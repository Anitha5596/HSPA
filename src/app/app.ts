import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyCardComponent } from './property/property-card/property-card.component';
import { PropertyList } from "./property/property-list/property-list";
import { NavBarComponent } from "./nav-bar/nav-bar.component"; 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PropertyCardComponent, PropertyList, NavBarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
